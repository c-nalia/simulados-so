/* Simulados de SO — lógica do quiz.
 * Os dados vêm de assets/js/dados/*.js (window.SIMULADOS).
 * O progresso fica salvo no localStorage do navegador.
 */
(function () {
  'use strict';

  var SIMULADOS = window.SIMULADOS || [];
  var LETRAS = 'abcde';
  var NIVEIS = {
    1: { nome: 'fácil', parte: 'Parte I', desc: 'conceitos e definições diretas' },
    2: { nome: 'intermediário', parte: 'Parte II', desc: 'cálculo ou aplicação de um modelo a um caso concreto' },
    3: { nome: 'avançado', parte: 'Parte III', desc: 'rastrear uma execução ou refutar um raciocínio plausível' },
    4: { nome: 'super avançado', parte: 'Parte IV', desc: 'rastreio formal ou efeitos não evidentes no código' }
  };
  var CHAVE = 'simulados-so-2026-2';
  var ORDEM_ABAS = ['s1', 's2', 's3', 's4', 's5', 'unificado'];

  var porId = {};
  SIMULADOS.forEach(function (s) { porId[s.id] = s; });

  // ---------- estado ----------
  var estado = carregar();

  function carregar() {
    var padrao = { quiz: 'unificado', modo: 'imediata', embaralhar: false, filtro: 'todas', quizzes: {} };
    try {
      var bruto = window.localStorage.getItem(CHAVE);
      if (bruto) {
        var e = JSON.parse(bruto);
        for (var k in padrao) if (!(k in e)) e[k] = padrao[k];
        return e;
      }
    } catch (err) { /* sem armazenamento: segue em memória */ }
    return padrao;
  }

  function salvar() {
    try { window.localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (err) { /* ignora */ }
  }

  function estadoQuiz(id) {
    if (!estado.quizzes[id]) estado.quizzes[id] = { resp: {}, entregue: false, ordem: {} };
    return estado.quizzes[id];
  }

  function quizAtual() { return porId[estado.quiz] || SIMULADOS[0]; }

  function ordem(id, qi, n) {
    var st = estadoQuiz(id);
    if (!estado.embaralhar) return seq(n);
    if (!st.ordem[qi] || st.ordem[qi].length !== n) {
      var p = seq(n);
      for (var i = n - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = p[i]; p[i] = p[j]; p[j] = t;
      }
      st.ordem[qi] = p;
      salvar();
    }
    return st.ordem[qi];
  }

  function seq(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  function respondida(st, qi) { return Object.prototype.hasOwnProperty.call(st.resp, qi); }

  function revelada(st, qi) {
    return estado.modo === 'imediata' ? respondida(st, qi) : st.entregue;
  }

  function placarDe(quiz) {
    var st = estadoQuiz(quiz.id);
    var r = { total: quiz.questoes.length, respondidas: 0, reveladas: 0, acertos: 0, niveis: {} };
    quiz.questoes.forEach(function (q, qi) {
      var nv = r.niveis[q.nv] || (r.niveis[q.nv] = { total: 0, acertos: 0 });
      nv.total++;
      if (respondida(st, qi)) {
        r.respondidas++;
        if (revelada(st, qi)) {
          r.reveladas++;
          if (st.resp[qi] === q.c) { r.acertos++; nv.acertos++; }
        }
      }
    });
    return r;
  }

  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1).replace('.', ','); }

  // ---------- elementos ----------
  var el = {
    abas: document.getElementById('abas'),
    cabecalho: document.getElementById('cabecalho'),
    questoes: document.getElementById('questoes'),
    bolhas: document.getElementById('bolhas'),
    placar: document.getElementById('placar'),
    resultado: document.getElementById('resultado'),
    entregar: document.getElementById('entregar'),
    refazer: document.getElementById('refazer'),
    embaralhar: document.getElementById('embaralhar')
  };

  function h(tag, attrs, filhos) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    (filhos || []).forEach(function (f) { if (f) n.appendChild(f); });
    return n;
  }

  // ---------- abas ----------
  function renderAbas() {
    el.abas.innerHTML = '';
    el.abas.setAttribute('role', 'tablist');
    ORDEM_ABAS.forEach(function (id) {
      var s = porId[id];
      if (!s) return;
      var p = placarDe(s);
      var mini = p.respondidas ? p.respondidas + '/' + p.total : '';
      var b = h('button', {
        type: 'button',
        role: 'tab',
        class: 'aba' + (id === 'unificado' ? ' destaque' : ''),
        'aria-selected': String(id === estado.quiz),
        onclick: function () { trocarQuiz(id); }
      }, [h('span', { text: s.titulo }), mini ? h('span', { class: 'mini', text: mini }) : null]);
      el.abas.appendChild(b);
    });
    var sel = el.abas.querySelector('[aria-selected="true"]');
    if (sel && el.abas.scrollWidth > el.abas.clientWidth) el.abas.scrollLeft = sel.offsetLeft - 16;
  }

  function trocarQuiz(id, depois) {
    estado.quiz = id;
    salvar();
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    renderTudo();
    if (depois) depois();
    else window.scrollTo(0, 0);
  }

  // ---------- questões ----------
  function idQuestao(quizId, qi) { return 'q-' + quizId + '-' + (qi + 1); }

  function passaFiltro(st, q, qi) {
    if (estado.filtro === 'erradas') return revelada(st, qi) && st.resp[qi] !== q.c;
    if (estado.filtro === 'branco') return !respondida(st, qi);
    return true;
  }

  function renderQuestoes() {
    var quiz = quizAtual();
    var st = estadoQuiz(quiz.id);
    el.questoes.innerHTML = '';
    var nvAtual = null;
    var mostradas = 0;
    quiz.questoes.forEach(function (q, qi) {
      if (!passaFiltro(st, q, qi)) return;
      if (q.nv !== nvAtual) {
        nvAtual = q.nv;
        var N = NIVEIS[q.nv];
        el.questoes.appendChild(h('h3', { class: 'parte', html: '<strong>' + N.parte + '</strong>, nível ' + N.nome + ': ' + N.desc }));
      }
      el.questoes.appendChild(renderQuestao(quiz, qi));
      mostradas++;
    });
    if (!mostradas) {
      var msg = estado.filtro === 'erradas'
        ? 'Nenhuma questão errada para revisar aqui. Escolha “Todas” para ver o simulado inteiro.'
        : 'Nenhuma questão em branco. Escolha “Todas” para ver o simulado inteiro.';
      el.questoes.appendChild(h('p', { class: 'vazio', text: msg }));
    }
  }

  function renderQuestao(quiz, qi) {
    var q = quiz.questoes[qi];
    var st = estadoQuiz(quiz.id);
    var rev = revelada(st, qi);
    var resp = respondida(st, qi) ? st.resp[qi] : null;
    var ord = ordem(quiz.id, qi, q.alt.length);

    var art = h('article', { class: 'questao', id: idQuestao(quiz.id, qi), 'aria-labelledby': idQuestao(quiz.id, qi) + '-t' });

    art.appendChild(h('div', { class: 'questao-topo' }, [
      h('span', { class: 'questao-num', id: idQuestao(quiz.id, qi) + '-t', text: 'Questão ' + (qi + 1) }),
      h('span', { class: 'questao-aula', text: q.aula })
    ]));

    if (q.fontes && q.fontes.length) {
      var f = h('p', { class: 'fontes' }, [h('span', { text: 'Junta:' })]);
      q.fontes.forEach(function (ref) {
        f.appendChild(h('button', {
          type: 'button', class: 'fonte', text: ref,
          title: 'Abrir a questão original',
          onclick: function () { irParaFonte(ref); }
        }));
      });
      art.appendChild(f);
    }

    art.appendChild(h('p', { class: 'enunciado', html: q.enun }));
    if (q.cod) art.appendChild(h('pre', { class: 'codigo' }, [h('code', { text: q.cod })]));

    var lista = h('ol', { class: 'alternativas', type: 'a' });
    ord.forEach(function (orig, pos) {
      var a = q.alt[orig];
      var letra = LETRAS[pos];
      var escolhida = resp === orig;
      var item = h('li');
      if (rev) {
        var certa = orig === q.c;
        var cls = 'alt ' + (certa ? 'certa' : 'errada') + (escolhida ? ' escolhida' : '');
        var exp = h('div', { class: 'explicacao' }, [
          h('span', { class: 'veredito ' + (certa ? 'sim' : 'nao'), text: certa ? 'Certa.' : 'Errada.' }),
          h('span', { html: a[1] })
        ]);
        var corpo = h('div', {}, [h('span', { html: a[0] }), escolhida ? h('span', { class: 'sua', text: '(sua resposta)' }) : null]);
        item.appendChild(h('div', { class: cls, tabindex: '-1', 'data-pos': pos }, [
          h('span', { class: 'letra', 'aria-hidden': 'true', text: letra }),
          corpo,
          exp
        ]));
      } else {
        item.appendChild(h('button', {
          type: 'button',
          class: 'alt' + (escolhida ? ' escolhida' : ''),
          'aria-pressed': String(escolhida),
          'aria-label': 'Alternativa ' + letra + ': ' + textoPuro(a[0]),
          'data-pos': pos,
          onclick: function () { responder(quiz.id, qi, orig, pos); }
        }, [h('span', { class: 'letra', 'aria-hidden': 'true', text: letra }), h('span', { html: a[0] })]));
      }
      lista.appendChild(item);
    });
    art.appendChild(lista);

    var rod = h('div', { class: 'questao-rodape' });
    if (rev) {
      if (resp === null) {
        rod.appendChild(h('span', { class: 'status-errado', text: 'Em branco. A certa é a (' + LETRAS[ord.indexOf(q.c)] + ').' }));
      } else if (resp === q.c) {
        rod.appendChild(h('span', { class: 'status-certo', text: 'Você acertou.' }));
      } else {
        rod.appendChild(h('span', { class: 'status-errado', text: 'Você marcou (' + LETRAS[ord.indexOf(resp)] + '); a certa é a (' + LETRAS[ord.indexOf(q.c)] + ').' }));
      }
      if (estado.modo === 'imediata' && resp !== null) {
        rod.appendChild(h('button', { type: 'button', class: 'link', text: 'Refazer esta questão', onclick: function () { refazerQuestao(quiz.id, qi); } }));
      }
    }
    if (rod.childNodes.length) art.appendChild(rod);
    return art;
  }

  function textoPuro(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent;
  }

  function responder(quizId, qi, orig, pos) {
    var st = estadoQuiz(quizId);
    if (estado.modo === 'imediata' && respondida(st, qi)) return;
    if (estado.modo === 'prova' && st.entregue) return;
    if (estado.modo === 'prova' && st.resp[qi] === orig) delete st.resp[qi]; // desmarcar
    else st.resp[qi] = orig;
    salvar();
    atualizarQuestao(quizId, qi, pos);
  }

  function refazerQuestao(quizId, qi) {
    var st = estadoQuiz(quizId);
    delete st.resp[qi];
    delete st.ordem[qi];
    salvar();
    atualizarQuestao(quizId, qi, 0);
  }

  function atualizarQuestao(quizId, qi, pos) {
    var quiz = porId[quizId];
    var antigo = document.getElementById(idQuestao(quizId, qi));
    if (antigo) {
      var novo = renderQuestao(quiz, qi);
      antigo.replaceWith(novo);
      var alvo = novo.querySelector('[data-pos="' + pos + '"]');
      if (alvo) alvo.focus({ preventScroll: true });
    }
    renderBolhas();
    renderPlacar();
    renderAbas();
    renderResultado();
  }

  // ---------- folha de respostas ----------
  function renderBolhas() {
    var quiz = quizAtual();
    var st = estadoQuiz(quiz.id);
    el.bolhas.innerHTML = '';
    quiz.questoes.forEach(function (q, qi) {
      var resp = respondida(st, qi) ? st.resp[qi] : null;
      var rev = revelada(st, qi);
      var ord = ordem(quiz.id, qi, q.alt.length);
      var cls = 'bolha';
      var letra = '';
      var desc = 'em branco';
      if (resp !== null) {
        letra = LETRAS[ord.indexOf(resp)];
        if (rev) {
          cls += resp === q.c ? ' certa' : ' errada';
          desc = 'marcou ' + letra + ', ' + (resp === q.c ? 'certa' : 'errada');
        } else {
          cls += ' marcada';
          desc = 'marcou ' + letra;
        }
      } else if (rev) {
        desc = 'em branco, a certa é ' + LETRAS[ord.indexOf(q.c)];
      }
      el.bolhas.appendChild(h('li', {}, [h('button', {
        type: 'button', class: cls,
        'aria-label': 'Questão ' + (qi + 1) + ': ' + desc,
        onclick: function () { irParaQuestao(quiz.id, qi); }
      }, [
        h('span', { class: 'marca', 'aria-hidden': 'true', text: letra }),
        h('span', { class: 'num', 'aria-hidden': 'true', text: String(qi + 1) })
      ])]));
    });
  }

  function renderPlacar() {
    var quiz = quizAtual();
    var st = estadoQuiz(quiz.id);
    var p = placarDe(quiz);
    if (estado.modo === 'prova' && !st.entregue) {
      el.placar.innerHTML = '<strong>' + p.respondidas + '</strong> de ' + p.total + ' marcadas. A nota aparece quando você entregar a prova.';
    } else if (!p.reveladas) {
      el.placar.innerHTML = 'Responda uma questão para ver a nota parcial.';
    } else {
      var nota = p.acertos * 10 / p.total;
      el.placar.innerHTML = '<span class="nota">' + fmt(nota) + '</span>de 10, com <strong>' + p.acertos + '</strong>' + (p.acertos === 1 ? ' acerto' : ' acertos') + ' em ' +
        p.reveladas + (p.reveladas === 1 ? ' respondida' : ' respondidas') + (p.reveladas < p.total ? ' (de ' + p.total + ')' : '') + '.';
    }
    el.entregar.hidden = !(estado.modo === 'prova' && !st.entregue);
  }

  function renderResultado() {
    var quiz = quizAtual();
    var st = estadoQuiz(quiz.id);
    var p = placarDe(quiz);
    var fim = estado.modo === 'prova' ? st.entregue : p.respondidas === p.total;
    if (!fim) { el.resultado.hidden = true; return; }
    var linhas = '';
    [1, 2, 3, 4].forEach(function (nv) {
      var n = p.niveis[nv];
      if (!n) return;
      linhas += '<tr><td>' + NIVEIS[nv].parte + ' (' + NIVEIS[nv].nome + ')</td><td>' + n.acertos + ' de ' + n.total + '</td></tr>';
    });
    var erradas = p.reveladas - p.acertos;
    var branco = p.total - p.respondidas;
    el.resultado.innerHTML =
      '<h2>Resultado: ' + fmt(p.acertos * 10 / p.total) + ' de 10</h2>' +
      '<p>' + p.acertos + (p.acertos === 1 ? ' acerto, ' : ' acertos, ') + erradas + (erradas === 1 ? ' erro' : ' erros') +
      (branco ? ' e ' + branco + ' em branco' : '') + '. Cada questão vale 0,5.</p>' +
      '<table><thead><tr><th>Parte</th><th>Acertos</th></tr></thead><tbody>' + linhas + '</tbody></table>';
    if (erradas) {
      var b = h('button', { type: 'button', class: 'botao', text: 'Revisar só as erradas', onclick: function () { definirFiltro('erradas'); window.scrollTo(0, 0); } });
      b.style.marginTop = '1rem';
      el.resultado.appendChild(b);
    }
    el.resultado.hidden = false;
  }

  // ---------- navegação ----------
  function irParaQuestao(quizId, qi) {
    var st = estadoQuiz(quizId);
    var q = porId[quizId].questoes[qi];
    if (!passaFiltro(st, q, qi)) definirFiltro('todas');
    var alvo = document.getElementById(idQuestao(quizId, qi));
    if (!alvo) return;
    var suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    alvo.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    alvo.classList.remove('piscar');
    void alvo.offsetWidth;
    alvo.classList.add('piscar');
    var foco = alvo.querySelector('button.alt, .alt');
    if (foco) foco.focus({ preventScroll: true });
  }

  function irParaFonte(ref) {
    var m = /^S(\d+)\s*Q(\d+)$/i.exec(ref.trim());
    if (!m) return;
    var quizId = 's' + m[1];
    var qi = parseInt(m[2], 10) - 1;
    if (!porId[quizId]) return;
    if (estado.filtro !== 'todas') definirFiltro('todas', true);
    trocarQuiz(quizId, function () { irParaQuestao(quizId, qi); });
  }

  // ---------- opções ----------
  function definirFiltro(f, semRender) {
    estado.filtro = f;
    salvar();
    var r = document.querySelector('input[name="filtro"][value="' + f + '"]');
    if (r) r.checked = true;
    if (!semRender) renderQuestoes();
  }

  function sincronizarOpcoes() {
    var m = document.querySelector('input[name="modo"][value="' + estado.modo + '"]');
    if (m) m.checked = true;
    var f = document.querySelector('input[name="filtro"][value="' + estado.filtro + '"]');
    if (f) f.checked = true;
    el.embaralhar.checked = !!estado.embaralhar;
  }

  document.querySelectorAll('input[name="modo"]').forEach(function (r) {
    r.addEventListener('change', function () {
      estado.modo = r.value;
      salvar();
      renderTudo();
    });
  });

  document.querySelectorAll('input[name="filtro"]').forEach(function (r) {
    r.addEventListener('change', function () { definirFiltro(r.value); });
  });

  el.embaralhar.addEventListener('change', function () {
    estado.embaralhar = el.embaralhar.checked;
    salvar();
    renderTudo();
  });

  el.entregar.addEventListener('click', function () {
    var quiz = quizAtual();
    var st = estadoQuiz(quiz.id);
    var p = placarDe(quiz);
    var branco = p.total - p.respondidas;
    if (branco && !window.confirm('Há ' + branco + (branco === 1 ? ' questão' : ' questões') + ' em branco. Entregar assim mesmo?')) return;
    st.entregue = true;
    salvar();
    renderTudo();
    el.resultado.scrollIntoView({ block: 'center' });
  });

  el.refazer.addEventListener('click', function () {
    var quiz = quizAtual();
    if (!window.confirm('Apagar as respostas de “' + quiz.titulo + '” e começar de novo?')) return;
    estado.quizzes[quiz.id] = { resp: {}, entregue: false, ordem: {} };
    salvar();
    renderTudo();
    window.scrollTo(0, 0);
  });

  // ---------- render geral ----------
  function renderCabecalho() {
    var quiz = quizAtual();
    el.cabecalho.innerHTML = '';
    el.cabecalho.appendChild(h('h2', { text: quiz.titulo }));
    el.cabecalho.appendChild(h('p', { text: quiz.descricao + ' ' + quiz.questoes.length + ' questões, 0,5 ponto cada.' }));
  }

  function renderTudo() {
    sincronizarOpcoes();
    renderAbas();
    renderCabecalho();
    renderQuestoes();
    renderBolhas();
    renderPlacar();
    renderResultado();
    document.title = quizAtual().titulo + ' — Simulados de Sistemas Operacionais';
  }

  var hash = (location.hash || '').replace('#', '');
  if (porId[hash]) estado.quiz = hash;
  if (!porId[estado.quiz]) estado.quiz = SIMULADOS[0] ? SIMULADOS[0].id : '';
  window.addEventListener('hashchange', function () {
    var id = (location.hash || '').replace('#', '');
    if (porId[id] && id !== estado.quiz) trocarQuiz(id);
  });
  renderTudo();
})();
