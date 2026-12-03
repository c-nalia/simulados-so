/* Simulado 5 — Sistemas Operacionais — UNESP 2026/2 (Aulas 1–5). Formato: ver simulado-1.js */
window.SIMULADOS = window.SIMULADOS || [];
window.SIMULADOS.push({
  id: 's5',
  titulo: 'Simulado 5',
  curto: 'S5',
  descricao: 'Aulas 1–5: hardware, visão geral de SO, processos, threads, concorrência.',
  questoes: [
    {
      nv: 1, aula: 'Aula 1 — o que uma instrução pode fazer',
      enun: 'As categorias de ação que uma instrução de máquina pode realizar são:',
      alt: [
        ['leitura, escrita e comparação;', 'Leitura e escrita são casos da transferência processador ↔ memória. A classificação vista em aula tem quatro categorias, incluindo E/S e controle.'],
        ['processador ↔ memória; processador ↔ E/S; processamento de dados (operações aritméticas e lógicas); e controle (alterar a sequência de execução, escrevendo no PC);', 'Uma mesma instrução pode combinar categorias, como somar ao acumulador um valor lido da memória.'],
        ['busca, decodificação, execução e armazenamento;', 'Essas são fases do ciclo de instrução, e não as categorias de ação.'],
        ['privilegiadas e não privilegiadas, apenas;', 'Privilegiada ou não é uma classificação de proteção, e não das ações que a instrução realiza.'],
        ['síncronas e assíncronas.', 'Síncrono/assíncrono classifica interrupções, e não instruções.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 1 — técnicas de E/S',
      enun: 'Sobre a E/S por interrupção, comparada à E/S programada:',
      alt: [
        ['é pior, pois obriga o processador a consultar o dispositivo em laço;', 'Consultar o dispositivo em laço é a E/S programada. A E/S por interrupção existe justamente para liberar a CPU disso.'],
        ['não exige salvar nem restaurar contexto, o que a torna gratuita;', 'Cada interrupção custa salvar e restaurar contexto, e esse custo é o que a torna insuficiente para dispositivos rápidos.'],
        ['transfere o bloco inteiro sem envolver o processador;', 'Isso é DMA.'],
        ['é muito melhor — o processador emite o comando e continua executando —, mas a CPU ainda participa de cada palavra transferida, e cada interrupção custa salvar/restaurar contexto: boa para dispositivos de baixa vazão, insuficiente para discos e rede;', 'É a vantagem e o limite da E/S por interrupção. O DMA é justamente a resposta a esse limite.'],
        ['só pode ser usada em sistemas com DMA.', 'A E/S por interrupção não depende de DMA; é anterior a ele.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 1 — SMP: o que muda para o sistema operacional',
      enun: 'O problema de coerência de cache em um SMP consiste em:',
      alt: [
        ['cada processador possui sua própria cache; se dois têm cópias do mesmo bloco e um deles escreve (especialmente com write-back), o outro pode ler um dado desatualizado — problema resolvido em hardware, mas com custo;', 'É uma das quatro coisas que mudam para o SO num SMP, ao lado do escalonamento, da sincronização interna (travas de verdade, porque desabilitar interrupções não basta) e da gerência de memória compartilhada.'],
        ['duas caches não poderem conter o mesmo bloco ao mesmo tempo;', 'Duas caches podem conter o mesmo bloco. O problema é manter essas cópias consistentes.'],
        ['a cache L3 ser compartilhada por todos os núcleos;', 'L3 compartilhada é uma escolha de projeto. O problema de coerência nasce das caches privadas.'],
        ['o tempo de acesso à memória ser diferente para cada processador;', 'Tempo de acesso desigual caracteriza NUMA, que é outro assunto.'],
        ['a cache perder seu conteúdo a cada troca de processo.', 'A cache não perde o conteúdo numa troca de processo: apenas fica “fria” para o processo novo.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 2 — o que o monitor exigiu do hardware',
      enun: 'Entre as exigências que o monitor dos sistemas em lote impôs ao hardware — e que herdamos até hoje —, o <em>temporizador</em> serve para:',
      alt: [
        ['medir o tempo de execução de cada job para fins de tarifação, apenas;', 'Dá para usá-lo na contabilização, mas o papel essencial é outro: retomar o controle de um job que não devolve a CPU.'],
        ['sincronizar o acesso de vários processadores à memória;', 'Isso é trabalho da arbitragem do barramento e dos mecanismos de coerência, e não do temporizador.'],
        ['impedir que um job monopolize a máquina: um laço infinito gera uma interrupção de relógio e o monitor (hoje, o kernel) retoma o controle;', 'Sem temporizador, um job em laço infinito nunca devolveria a CPU. A interrupção de relógio garante que o monitor (hoje, o kernel) sempre retome o controle.'],
        ['garantir que o job de usuário não escreva na área do monitor;', 'Isso é proteção de memória, outro dos pilares da mesma lista.'],
        ['permitir que apenas o monitor execute operações de E/S.', 'Isso é o papel das instruções privilegiadas, outro pilar da mesma lista.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 2 — tolerância a falhas: mecanismos',
      enun: 'Os mecanismos de tolerância a falhas classificam-se em:',
      alt: [
        ['preventivos, corretivos e preditivos;', 'Essa é uma classificação de manutenção, e não dos mecanismos de tolerância a falhas vistos em aula.'],
        ['locais, remotos e distribuídos;', 'Não é essa a classificação. Qualquer tipo de redundância pode ser local ou distribuída.'],
        ['de hardware e de software, apenas;', 'A classificação é pelo tipo de redundância (espacial, temporal, de informação), e não por hardware/software.'],
        ['síncronos e assíncronos;', 'Síncrono/assíncrono não é a classificação de tolerância a falhas.'],
        ['redundância espacial (componentes replicados: fontes duplas, RAID, servidores espelhados), redundância temporal (repetir a operação após uma falha transiente) e redundância de informação (bits extras que detectam ou corrigem erros: paridade, ECC).', 'No SO, em particular: isolamento processo–kernel e processo–processo, checkpoints e logs (journaling) e reinício limpo de serviços que falham.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 2 — os quatro sistemas, lado a lado',
      enun: 'Comparando as unidades de isolamento de Windows, Linux e Android:',
      alt: [
        ['nos três sistemas, a unidade de isolamento é o processo;', 'Os três diferem: o Windows usa objeto + ACL e o Android usa um usuário Linux por app.'],
        ['no Windows é o objeto com sua lista de controle de acesso (ACL); no Linux, o usuário/processo; no Android, cada aplicação é um usuário Linux diferente;', 'Essa linha resume a filosofia de segurança de cada sistema. O resto da tabela: kernel híbrido em camadas (Windows), monolítico modular (Linux), Linux modificado (Android).'],
        ['no Windows é o usuário; no Linux, o contêiner; no Android, a thread;', 'No Linux a unidade é usuário/processo (contêineres são um mecanismo extra), e no Android é a aplicação, cada uma como usuário, e não a thread.'],
        ['apenas o Windows possui mecanismo de isolamento, por ser de código fechado;', 'Linux e Android também isolam (por usuário/processo). Ser de código fechado não tem relação com isso.'],
        ['no Android o isolamento é feito pelo hardware do dispositivo móvel.', 'No Android o isolamento é feito pelo kernel Linux, que dá um UID diferente a cada aplicação.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 3 — as transições que importam',
      enun: 'No modelo de cinco estados, a transição Executando → Pronto é chamada “tempo esgotado” e ocorre:',
      alt: [
        ['ao fim da fatia de tempo ou por preempção em favor de um processo de maior prioridade — o processo ainda pode executar, apenas perdeu a vez;', 'Nada falta ao processo para continuar: ele apenas perdeu a vez na CPU, e por isso volta a Pronto (não a Bloqueado).'],
        ['quando o processo pede uma operação de E/S;', 'Pedir E/S leva Executando → Bloqueado (“esperar evento”).'],
        ['quando o processo termina normalmente;', 'Terminar leva Executando → Saída (“liberar”).'],
        ['quando o SO precisa de memória e envia o processo para o disco;', 'Mandar o processo para o disco é “suspender”, do modelo de sete estados.'],
        ['quando o evento pelo qual o processo esperava finalmente ocorre.', 'A ocorrência do evento leva Bloqueado → Pronto (“evento ocorre”).']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 3 — fork() + exec()',
      enun: 'Sobre a combinação <code>fork()</code> + <code>exec()</code>:',
      alt: [
        ['o exec() cria um novo processo, filho de quem o chamou;', 'Quem cria processo é o <code>fork()</code>. O <code>exec()</code> troca o programa do próprio processo, que mantém o mesmo PID.'],
        ['o fork() já carrega o novo programa, e o exec() apenas ajusta os argumentos;', 'O <code>fork()</code> só duplica o processo; quem carrega o programa novo é o <code>exec()</code>.'],
        ['o exec() devolve o controle ao programa anterior assim que o novo termina;', 'Quando dá certo, o <code>exec()</code> não retorna, porque o código antigo foi substituído. Quem espera o término é o pai, com <code>wait()</code>.'],
        ['o par só pode ser usado pelo processo de PID 1;', 'Qualquer processo pode usar <code>fork()</code> + <code>exec()</code>. É assim que o shell executa cada comando.'],
        ['o fork() duplica o processo e o exec() substitui o código e a memória do filho pelo novo programa, mantendo o mesmo PID — é assim que o shell executa cada comando, e é por isso que os processos formam uma árvore com raiz no PID 1.', 'O <code>fork()</code> sozinho só faz cópias; quem troca o programa é o <code>exec()</code>. O pai recolhe o código de saída com <code>wait()</code>.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 4 — estudo de caso: Android',
      enun: 'A regra de ouro do desenvolvedor Android quanto a threads é:',
      alt: [
        ['criar uma thread por componente visual da interface;', 'Os componentes visuais são todos atualizados pela thread de UI. Uma thread por componente não é a regra.'],
        ['executar toda a lógica de rede na thread principal, para simplificar a atualização da tela;', 'Rede na thread principal trava a interface. O Android chega a proibir isso, lançando <code>NetworkOnMainThreadException</code>.'],
        ['nunca bloquear a thread de interface (UI): rede e disco devem ir para threads de fundo, sob pena de o sistema matar o aplicativo por ANR (Application Not Responding);', 'É a lição dos usos típicos de threads (trabalho de frente e de fundo) em escala industrial: interface responsiva = trabalho pesado em outra thread.'],
        ['usar apenas threads de usuário (ULT), pois o ART não suporta threads de kernel;', 'Cada thread do ART corresponde a uma thread do kernel Linux (KLT).'],
        ['desativar o multithreading em aplicativos que usam o ART.', 'Multithreading é essencial no Android, justamente para manter a UI livre.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 4 — programando com pthreads',
      enun: 'Sobre a API POSIX de threads (pthreads):',
      alt: [
        ['pthread_create cria um processo filho, equivalente ao fork();', '<code>pthread_create</code> cria uma thread no mesmo processo, compartilhando a memória. Quem cria processo é o <code>fork()</code>.'],
        ['pthread_join encerra imediatamente a thread indicada;', '<code>pthread_join</code> espera a thread terminar; não a encerra.'],
        ['não é necessária nenhuma opção especial de compilação;', 'É preciso compilar com <code>-pthread</code>.'],
        ['pthread_create cria a thread que executará a função indicada e pthread_join espera a thread terminar (o equivalente ao wait() dos processos); compila-se com gcc prog.c -o prog -pthread e, no Linux, cada pthread_create vira um clone() — uma KLT visível em ps -L;', 'Cuidado com o vocabulário: no Linux, “kernel thread” (kthread) é uma thread do próprio kernel, como <code>[kworker]</code>, e não se confunde com KLT, que é a thread de uma aplicação escalonada pelo kernel.'],
        ['cada pthread_create cria uma ULT pura, invisível ao kernel.', 'No Linux, cada pthread é uma KLT (via <code>clone()</code>), visível em <code>ps -L</code>.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 5 — os seis requisitos',
      enun: 'Entre os seis requisitos de uma solução de exclusão mútua, o requisito de <em>entrada sem demora</em> afirma que:',
      alt: [
        ['se não há ninguém na seção crítica, o processo que pede para entrar deve entrar imediatamente;', 'É o enunciado da entrada sem demora.'],
        ['nenhum processo pode permanecer na seção crítica por tempo ilimitado;', 'Esse é o requisito de permanência finita, outro da lista.'],
        ['um processo que para fora da seção crítica não pode atrapalhar os demais;', 'Esse é o requisito de ausência de interferência.'],
        ['nada pode ser assumido sobre as velocidades relativas dos processos nem sobre o número de processadores;', 'Esse é o requisito de ausência de hipóteses.'],
        ['quem pede para entrar não pode ser adiado indefinidamente.', 'Esse é o requisito de ausência de espera indefinida (nem deadlock, nem starvation).']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 5 — soluções de hardware',
      enun: 'Desabilitar interrupções como forma de garantir exclusão mútua:',
      alt: [
        ['é a técnica usada pelas aplicações de usuário em sistemas POSIX;', 'Desabilitar interrupções é uma instrução privilegiada: aplicações de usuário nem conseguem executá-la.'],
        ['funciona em qualquer configuração, inclusive em multiprocessadores;', 'Em multiprocessador os outros núcleos continuam executando e podem entrar na seção crítica.'],
        ['não garante exclusão mútua nem mesmo em um uniprocessador;', 'Em uniprocessador a intercalação só acontece por interrupção. Desabilitá-las garante a exclusão mútua.'],
        ['é preferível aos semáforos por não exigir estruturas de dados adicionais;', 'Degrada o sistema inteiro e não serve em multiprocessador. Semáforos são a ferramenta geral.'],
        ['garante exclusão mútua em um uniprocessador (onde a intercalação só ocorre por interrupção), mas degrada o sistema inteiro, é instrução privilegiada — restrita ao kernel — e não funciona em multiprocessador, pois o outro núcleo continua executando.', 'Uso legítimo: trechos curtíssimos do próprio kernel. No Linux, num uniprocessador, a trava giratória degenera exatamente nisso: desabilitar e reabilitar interrupções.']
      ],
      c: 4
    },
    {
      nv: 2, aula: 'Aula 1 — técnicas de E/S e DMA',
      enun: 'Um dispositivo transfere registros de 1024 bytes. Com E/S por interrupção há uma interrupção por byte, e cada interrupção custa 2 µs de CPU; com DMA há uma única interrupção por registro, também de 2 µs. O tempo de CPU gasto por registro em cada técnica é, respectivamente:',
      alt: [
        ['1024 µs e 2 µs', '1024 é o número de interrupções, e não o tempo. Cada uma custa 2 µs: 1024 × 2 = 2048 µs.'],
        ['2048 µs e 2 µs', 'Por interrupção: 1024 × 2 = 2048 µs por registro. Com DMA: 2 µs por registro, mais de mil vezes menos CPU, porque o controlador transfere direto para a memória (roubando ciclos do barramento) e interrompe só no final.'],
        ['2048 µs e 1024 µs', 'No DMA há uma única interrupção por registro: 2 µs, e não 1024 µs.'],
        ['512 µs e 2 µs', 'Nada divide por 2: são 1024 interrupções de 2 µs cada.'],
        ['2 µs e 2048 µs', 'Está invertida: quem paga uma interrupção por byte é a E/S por interrupção.']
      ],
      c: 1
    },
    {
      nv: 2, aula: 'Aula 2 — tolerância a falhas: métricas',
      enun: 'Um sistema classificado como “tolerante a falhas” tem disponibilidade de 99,999%. A indisponibilidade correspondente, ao longo de um ano, é de aproximadamente:',
      alt: [
        ['3,7 dias', '3,7 dias por ano corresponde a 99% (classe convencional).'],
        ['8,8 horas', '8,8 horas por ano corresponde a 99,9% (alta disponibilidade).'],
        ['5 minutos', '0,00001 × 365 × 24 × 60 ≈ 5,3 minutos por ano.'],
        ['1 hora', '1 h por ano corresponderia a cerca de 99,989%. Com 99,999% são cerca de 5 min.'],
        ['50 minutos', '~53 min por ano corresponde a 99,99%. Mais um 9 divide por 10: ~5 min.']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 3 — o custo, em ordens de grandeza; Aula 4 — PCB/TCB',
      enun: 'Sobre o custo de uma troca de processo, é correto afirmar que:',
      alt: [
        ['é desprezível em processadores modernos, pois o hardware salva o contexto automaticamente;', 'O hardware salva só PSW e PC, e o custo indireto (caches e TLB frios) está longe de ser desprezível.'],
        ['é igual ao de uma troca de modo, já que ambas salvam os mesmos registradores;', 'A troca de processo contém trocas de modo e muito mais: filas, mapas de memória e efeitos de cache.'],
        ['corresponde apenas ao tempo gasto pelo algoritmo de escalonamento;', 'O algoritmo é só uma parte. Há também salvar e restaurar o contexto, e há os custos indiretos.'],
        ['o trabalho direto (PCB, filas, mapas de memória) custa alguns microssegundos, mas o custo indireto costuma dominar: caches e TLB ficam cheios de dados do processo antigo, e o novo começa “frio”, sofrendo faltas até reaquecer — por isso as fatias de tempo não podem ser curtas demais;', 'É também por isso que os escalonadores tentam manter o processo no mesmo núcleo (afinidade), e por isso threads do mesmo processo trocam sem trocar de espaço de endereçamento.'],
        ['é menor que o de uma troca entre threads do mesmo processo, porque o PCB já está carregado.', 'É o contrário: trocar entre threads do mesmo processo é mais barato, porque o espaço de endereçamento não muda.']
      ],
      c: 3
    },
    {
      nv: 2, aula: 'Aula 4 — Amdahl × Gustafson',
      enun: 'A diferença essencial entre as leis de Amdahl e de Gustafson é:',
      alt: [
        ['Amdahl vale para threads e Gustafson, para processos;', 'As duas valem para qualquer forma de paralelismo. A diferença está no que se mantém fixo.'],
        ['Amdahl mantém o problema fixo e pergunta quanto mais rápido a mesma tarefa termina (mede latência), ao passo que Gustafson supõe o problema escalado com o número de núcleos e pergunta quanto mais trabalho se faz no mesmo tempo (mede vazão);', 'Nenhuma das duas está errada: respondem a perguntas diferentes. A fração serial só é teto com problema de tamanho fixo, e é por isso que um banco de dados escala até 64 CPUs sem contradizer Amdahl (são transações independentes, e mede-se vazão).'],
        ['Gustafson demonstra que a lei de Amdahl está errada;', 'Nenhuma das duas está errada: elas respondem a perguntas diferentes.'],
        ['Amdahl considera o custo de comunicação entre threads, e Gustafson o ignora;', 'Nenhuma das duas, na forma básica, modela custo de comunicação.'],
        ['as duas leis produzem sempre o mesmo valor de ganho de velocidade.', 'Dão valores diferentes, porque Gustafson cresce o problema junto com N.']
      ],
      c: 1
    },
    {
      nv: 3, aula: 'Aula 5 — o que os quatro fracassos ensinam; Dekker e Peterson',
      enun: 'Nas soluções de software para exclusão mútua, qual é o papel das variáveis <code>flag</code> e <code>turn</code>?',
      alt: [
        ['flag conta quantos processos já entraram na seção crítica e turn limita esse número;', '<code>flag</code> indica quem quer entrar, e <code>turn</code> indica de quem é a vez no desempate. Nenhuma das duas é contador.'],
        ['as duas são redundantes: qualquer uma delas, sozinha, resolve o problema;', 'Sozinhas, as duas falham: só com <code>turn</code> há alternância obrigatória; só com <code>flag</code> aparecem falta de exclusão mútua, deadlock ou livelock.'],
        ['turn indica qual processo está dentro da seção crítica e flag, qual já saiu;', '<code>turn</code> não indica quem está dentro: é o desempate. <code>flag</code> indica intenção de entrar.'],
        ['flag é usada apenas em multiprocessadores e turn, apenas em uniprocessadores;', 'As duas são usadas juntas, qualquer que seja o número de processadores.'],
        ['flag torna visível o estado dos dois processos (quem quer entrar) — sem ela, a primeira tentativa impõe alternância obrigatória; turn é o desempate que acaba com a “cortesia mútua” da quarta tentativa. Em Peterson, cada processo cede a vez ao outro antes de testar, e quem escreveu em turn por último é quem espera.', 'A solução correta junta as duas, como fazem Dekker e, de forma bem mais simples, Peterson. Só com <code>flag</code>, conforme a ordem das linhas, sai a 2ª tentativa (sem exclusão mútua), a 3ª (deadlock) ou a 4ª (livelock).']
      ],
      c: 4
    },
    {
      nv: 3, aula: 'Aula 3 — execução do SO',
      enun: 'Sobre as três formas de organizar a execução do próprio sistema operacional:',
      alt: [
        ['no modelo adotado pelo UNIX e, em essência, pelo Linux, o kernel executa dentro do contexto do processo que o chamou — com uma pilha de kernel na imagem de cada processo —, de modo que uma chamada de sistema exige apenas troca de modo, e não troca de processo; na prática o Linux mistura esse modelo com funções de SO implementadas como threads de kernel dedicadas ([kworker] e afins);', 'Os sistemas reais misturam as três formas. No UNIX/Linux predomina o kernel no contexto do processo, complementado por threads de kernel.'],
        ['o kernel sempre executa como um processo separado, escalonado como qualquer outro;', 'Isso distorce a abordagem “SO baseado em processos”: nela, algumas funções viram processos, e não o kernel inteiro “sempre”. E não é o modelo do UNIX/Linux.'],
        ['o SO executa necessariamente fora de qualquer processo, com pilha própria, em todos os sistemas modernos;', 'Isso é o kernel separado, a abordagem tradicional. Não vale “necessariamente” nem “em todos” os sistemas modernos.'],
        ['as três formas são equivalentes em custo, pois toda chamada de sistema provoca uma troca de processo;', 'No modelo do UNIX a chamada de sistema exige só troca de modo. Os custos das três formas não são equivalentes.'],
        ['implementar funções do SO como processos separados é incompatível com multiprocessadores.', 'É o contrário: o SO baseado em processos combina bem com SMP, porque as funções do SO podem rodar em processadores diferentes.']
      ],
      c: 0
    },
    {
      nv: 4, aula: 'Aula 5 — buffer finito; os cinco erros clássicos',
      enun: 'No produtor–consumidor com buffer finito de N posições usam-se três semáforos: <code>s = 1</code> (exclusão mútua), <code>n = 0</code> (itens disponíveis) e <code>e = N</code> (vagas livres). Um programador escreveu o produtor assim. A análise correta é:',
      cod: 'produtor() {\n  while (true) {\n    produz(item);\n    semWait(s);            /* exclusao mutua ANTES */\n    semWait(e);            /* ... e so entao espera por vaga */\n    insere(item);\n    semSignal(s);\n    semSignal(n);\n  }\n}',
      alt: [
        ['o código está correto: a ordem dos semWait é indiferente, pois ambos são atômicos;', 'Cada operação é atômica, mas a ordem importa: bloquear em e segurando s impede o consumidor de criar vagas.'],
        ['o erro provoca perda de itens quando o buffer está cheio, mas não trava o sistema;', 'Semáforos não descartam itens. O efeito do erro é travar.'],
        ['há deadlock sempre que o buffer encher: o produtor toma s, bloqueia em semWait(e) sem devolvê-lo, e o consumidor — único capaz de criar vagas — fica bloqueado em semWait(s); é a mesma falha, espelhada, de inverter semWait(n) e semWait(s) no consumidor, e ela é intermitente, pois só se manifesta no buffer cheio;', 'Regra geral: o semáforo de contagem vem sempre antes do de exclusão mútua. Nunca se bloqueia numa condição segurando a trava. Lembre que e e n são espelhos: vagas + itens = N.'],
        ['o erro provoca livelock: produtor e consumidor alternam indefinidamente sem progresso;', 'Os dois ficam bloqueados, parados: é deadlock, não livelock.'],
        ['o problema se resolve inicializando e com 0 em vez de N.', 'Com e = 0 o produtor bloquearia logo no começo e nunca produziria. O erro está na ordem dos <code>semWait</code>, e não no valor inicial.']
      ],
      c: 2
    },
    {
      nv: 4, aula: 'Aula 4 — ULT × KLT; perguntas de fixação',
      enun: 'Uma aplicação de cálculo intensivo em CPU, perfeitamente paralelizável, é escrita com 8 threads de usuário puras (ULT) e executada em um processador de 8 núcleos. O desempenho esperado é:',
      alt: [
        ['ganho de aproximadamente 8×, pois há 8 núcleos e 8 threads;', 'O kernel não enxerga as 8 ULTs. Ele vê um processo e o executa em um núcleo de cada vez.'],
        ['ganho de aproximadamente 8×, mas apenas se o programa for compilado com -pthread;', '<code>-pthread</code> liga a biblioteca de pthreads (KLTs no Linux), mas não transforma ULTs puras em KLTs.'],
        ['ganho proporcional ao número de núcleos, limitado apenas pela lei de Amdahl;', 'Amdahl supõe que a parte paralela de fato roda em N processadores. Aqui o kernel nem distribui as threads entre os núcleos.'],
        ['nenhum ganho de paralelismo: o kernel enxerga um único processo e o escalona em um processador por vez, de modo que as 8 ULTs se intercalam em um só núcleo — o paralelismo real exigiria KLTs (modelo 1:1), que o kernel escalona individualmente;', 'É a segunda grande desvantagem das ULTs puras, ao lado do bloqueio: a troca entre elas é baratíssima, mas o kernel não as enxerga e não pode espalhá-las pelos núcleos. Por isso o 1:1 venceu na prática.'],
        ['perda de desempenho por falso compartilhamento entre as 8 threads.', 'Nada no enunciado indica dados adjacentes. E sem paralelismo real as ULTs nem rodam ao mesmo tempo em núcleos diferentes para disputar uma linha de cache.']
      ],
      c: 3
    }
  ]
});
