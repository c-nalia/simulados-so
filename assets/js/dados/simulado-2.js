/* Simulado 2 — Sistemas Operacionais — UNESP 2026/2 (Aulas 1–5). Formato: ver simulado-1.js */
window.SIMULADOS = window.SIMULADOS || [];
window.SIMULADOS.push({
  id: 's2',
  titulo: 'Simulado 2',
  curto: 'S2',
  descricao: 'Aulas 1–5: hardware, visão geral de SO, processos, threads, concorrência.',
  questoes: [
    {
      nv: 1, aula: 'Aula 1 — a palavra de estado do programa',
      enun: 'A palavra de estado do programa (PSW) reúne:',
      alt: [
        ['o endereço da próxima instrução e o da instrução em execução;', 'O endereço da próxima instrução fica no PC, e a instrução corrente fica no IR. A PSW guarda o estado: condições, interrupções e modo.'],
        ['a tabela de páginas do processo em execução;', 'A tabela de páginas é uma estrutura de memória do processo, apontada por registradores da MMU. Não faz parte da PSW.'],
        ['o conteúdo da pilha de kernel do processo corrente;', 'A pilha de kernel é uma área de memória. A PSW é um registrador (ou conjunto de registradores) de estado.'],
        ['os códigos de condição da última operação, o bit de habilitação de interrupções e o modo de execução (usuário ou supervisor);', 'É o modo de execução registrado na PSW que permite ao hardware recusar instruções privilegiadas a programas de usuário. Essa é a base da proteção do SO.'],
        ['a lista dos dispositivos de E/S disponíveis no sistema.', 'A lista de dispositivos é informação que o SO mantém em suas tabelas de E/S, e não um registrador do processador.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 1 — classes de interrupções',
      enun: 'Qual das interrupções abaixo é <em>síncrona</em>, isto é, ocorre sempre no mesmo ponto da execução do programa?',
      alt: [
        ['interrupção de temporizador;', 'O temporizador dispara em função do tempo, e não do ponto em que o programa está: é assíncrono.'],
        ['interrupção de conclusão de E/S emitida pelo controlador de disco;', 'A conclusão da E/S depende do dispositivo, não da instrução que está executando: é assíncrona.'],
        ['exceção de programa, como divisão por zero ou instrução ilegal;', 'Exceções de programa são geradas pela própria execução: rodando de novo com os mesmos dados, ocorrem no mesmo ponto. Por isso são síncronas. Temporizador, E/S e falha de hardware são assíncronas.'],
        ['interrupção por falha de hardware, como queda de energia;', 'Uma queda de energia pode acontecer em qualquer ponto da execução: é assíncrona.'],
        ['interrupção gerada pela placa de rede ao receber um pacote.', 'A chegada de pacotes depende da rede, não do programa: é assíncrona.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 1 — a pirâmide da hierarquia de memória',
      enun: 'Descendo a pirâmide da hierarquia de memória (dos registradores ao disco):',
      alt: [
        ['aumentam o custo por bit e a capacidade, e diminui o tempo de acesso;', 'Descendo a pirâmide, o custo por bit diminui e o tempo de acesso aumenta, ao contrário do que diz a alternativa.'],
        ['diminuem o custo por bit e a capacidade, e aumenta o tempo de acesso;', 'A capacidade aumenta ao descer: o disco é muito maior que os registradores.'],
        ['todas as grandezas aumentam;', 'Custo por bit e frequência de acesso diminuem ao descer.'],
        ['apenas a capacidade muda; custo por bit e tempo de acesso são aproximadamente constantes;', 'As três grandezas variam várias ordens de grandeza de um nível para outro.'],
        ['diminui o custo por bit, aumentam a capacidade e o tempo de acesso, e diminui a frequência de acesso pelo processador.', 'O último item é o que faz o esquema funcionar: os níveis grandes e lentos são os menos acessados, graças à localidade de referência.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 2 — o que é um sistema operacional',
      enun: 'Os três objetivos permanentes de um sistema operacional são:',
      alt: [
        ['portabilidade, compatibilidade e desempenho;', 'São qualidades desejáveis, mas não a tríade de objetivos do SO vista em aula.'],
        ['conveniência, eficiência e capacidade de evoluir;', 'Conveniência (fácil de usar e programar), eficiência (explorar bem o hardware) e capacidade de evoluir (aceitar hardware e serviços novos sem reescrever tudo).'],
        ['segurança, tolerância a falhas e virtualização;', 'São temas e mecanismos importantes, mas não os objetivos permanentes.'],
        ['multiprogramação, memória virtual e sistema de arquivos;', 'São técnicas e recursos com que o SO atinge seus objetivos, e não os objetivos em si.'],
        ['justiça, vazão e tempo de resposta.', 'São critérios de escalonamento, e não objetivos do SO como um todo.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 2 — lotes multiprogramados',
      enun: 'A multiprogramação consiste em:',
      alt: [
        ['manter vários jobs na memória ao mesmo tempo, de modo que a CPU passe a executar outro quando o job corrente espera E/S;', 'Enquanto um job espera E/S, a CPU executa outro, e com isso a ociosidade cai.'],
        ['dividir um programa em várias threads para ocupar vários núcleos;', 'Isso é multithreading (paralelismo dentro de um programa), e não multiprogramação.'],
        ['executar vários sistemas operacionais na mesma máquina física;', 'Isso é virtualização.'],
        ['atender vários usuários interativos em terminais, dando a cada um fatias curtas de CPU;', 'Isso é tempo compartilhado: multiprogramação aplicada a usuários interativos, com outro objetivo (minimizar o tempo de resposta, e não maximizar o uso da CPU).'],
        ['deixar cada job usar a CPU até terminar, sem interrupções.', 'Isso é monoprogramação (lote simples), em que a CPU fica ociosa sempre que o job espera E/S.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 3 — dentro do PCB',
      enun: 'As informações mantidas no PCB dividem-se em três categorias:',
      alt: [
        ['código, dados e pilha;', 'Código, dados e pilha formam, junto com o PCB, a imagem do processo. Não são as categorias do PCB.'],
        ['identificação, estado do processador e controle do processo;', 'Identificação (PID, PID do pai, usuário dono); estado do processador (registradores, PC, PSW, ponteiros de pilha); controle (estado, prioridade, evento aguardado, filas, recursos, contabilização).'],
        ['tabelas de memória, de E/S e de arquivos;', 'São tabelas que o SO mantém para gerenciar recursos, e não as categorias do PCB.'],
        ['prioridade, quantum e tempo de CPU restante;', 'São itens da categoria “controle do processo”, apenas uma das três.'],
        ['PC, IR e PSW, apenas.', 'PC e PSW fazem parte do estado do processador salvo no PCB, mas o PCB guarda muito mais (identificação e controle).']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 3 — despachante × escalonador',
      enun: 'A distinção entre escalonador e despachante é que:',
      alt: [
        ['o escalonador é o mecanismo que salva e restaura o contexto; o despachante é a política que escolhe o processo;', 'Está invertida. O escalonador é a política (quem executa); o despachante é o mecanismo (a troca de contexto).'],
        ['são dois nomes para a mesma rotina do kernel;', 'São funções distintas. Separá-las é o que permite trocar o algoritmo de escalonamento sem reescrever a troca de contexto.'],
        ['o escalonador decide qual processo executa (política); o despachante entrega a CPU a ele, salvando e restaurando contexto e mapas de memória (mecanismo);', 'Política separada de mecanismo. No Linux o mecanismo está em <code>context_switch()</code>/<code>switch_to</code> e a política nas classes de escalonamento.'],
        ['o escalonador executa em modo usuário e o despachante em modo kernel;', 'Os dois são código do kernel e executam em modo supervisor.'],
        ['o despachante é um processo de sistema, escalonado como qualquer outro.', 'O despachante é uma rotina do kernel executada entre um processo e outro. Não é escalonado como processo.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 3 — os passos de uma troca de processo',
      enun: 'Em uma troca de processo, o contexto do processo que deixa a CPU é salvo:',
      alt: [
        ['na pilha de usuário do próximo processo;', 'A pilha de usuário do próximo processo pertence a ele. Guardar ali o contexto de outro processo quebraria o isolamento.'],
        ['em registradores reservados do processador, de uso exclusivo do SO;', 'Não há registradores reservados para guardar o contexto de todos os processos. O contexto vai para a memória, no PCB.'],
        ['sempre no disco, por meio de swapping;', 'Swapping é suspensão (modelo de sete estados) e é exceção. Uma troca de processo comum não envolve o disco.'],
        ['no PCB do próprio processo, de onde será restaurado quando ele voltar a executar;', 'É isso que permite interromper um processo e retomá-lo depois como se nada tivesse acontecido.'],
        ['em lugar nenhum: o processo reinicia do começo quando volta.', 'Se o contexto não fosse salvo, o processo não continuaria de onde parou e a multiprogramação seria inviável.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 4 — por que threads? quatro números',
      enun: 'Qual é a vantagem das threads sobre os processos?',
      alt: [
        ['threads são isoladas umas das outras, o que elimina os erros de concorrência;', 'Threads do mesmo processo compartilham memória, ou seja, não são isoladas. É justamente por isso que exigem sincronização.'],
        ['threads do mesmo processo têm espaços de endereçamento distintos, o que simplifica a proteção;', 'Threads do mesmo processo compartilham um único espaço de endereçamento.'],
        ['threads dispensam pilha própria, o que economiza memória;', 'Cada thread tem pilha própria. O que se compartilha são os recursos do processo.'],
        ['threads eliminam a necessidade de escalonamento;', 'Threads continuam precisando ser escalonadas, seja pela biblioteca, seja pelo kernel.'],
        ['criar, terminar e trocar threads é bem mais barato, e a comunicação entre elas dispensa o kernel, pois compartilham a memória do processo.', 'Multiplica-se o que é barato (o fluxo de execução) e compartilha-se o que é caro (os recursos). O compartilhamento também é o perigo: exige disciplina de sincronização.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 4 — threads de kernel',
      enun: 'Sobre as threads de kernel (KLT), é correto afirmar que:',
      alt: [
        ['o kernel não as enxerga: quem as escalona é a biblioteca de threads;', 'Isso descreve as ULTs. As KLTs são justamente as que o kernel enxerga e escalona.'],
        ['uma chamada bloqueante feita por uma delas bloqueia todas as threads do processo;', 'Bloquear o processo inteiro é desvantagem das ULTs. Com KLTs o kernel bloqueia só a thread que fez a chamada.'],
        ['o kernel escalona cada thread individualmente: elas podem executar em paralelo em vários núcleos, e o bloqueio de uma não impede as demais;', 'Paralelismo real e bloqueio individual: essas duas propriedades fizeram o modelo 1:1 vencer em Linux, Windows e macOS. O preço é que toda operação de thread passa pelo kernel.'],
        ['criar e trocar threads não exige troca de modo;', 'Como é o kernel quem gerencia as KLTs, criar e trocar threads exige entrar no kernel (troca de modo). Esse é o preço delas.'],
        ['existem apenas em sistemas operacionais de tempo real.', 'KLTs são o modelo padrão (1:1) dos sistemas de uso geral: Linux, Windows e macOS.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 5 — vocabulário e os seis requisitos',
      enun: 'Exclusão mútua é a garantia de que:',
      alt: [
        ['nenhum processo espera indefinidamente para entrar na seção crítica;', 'Esse é o requisito de ausência de espera indefinida. É desejável, mas não é a definição de exclusão mútua.'],
        ['no máximo um fluxo executa a seção crítica de um mesmo recurso compartilhado a cada instante;', 'É o requisito fundamental para preservar a consistência do estado compartilhado.'],
        ['dois processos nunca trocam mensagens ao mesmo tempo;', 'Troca de mensagens é outro mecanismo. Exclusão mútua fala da seção crítica sobre um recurso compartilhado.'],
        ['o resultado do programa não depende da velocidade relativa dos processos;', 'Essa é a propriedade geral que a concorrência exige do SO. A exclusão mútua ajuda a obtê-la, mas não é a definição.'],
        ['a espera ocupada é eliminada.', 'Dá para obter exclusão mútua com espera ocupada (spinlock). Eliminar a espera ocupada é outra questão.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 5 — semáforos; semáforo binário × mutex',
      enun: 'Sobre as operações de um semáforo, é correto afirmar que:',
      alt: [
        ['semWait decrementa s e, se s ficar negativo, bloqueia o fluxo na fila do semáforo; semSignal incrementa s e, se s continuar não positivo, desbloqueia um fluxo da fila;', 'Quando s < 0, |s| é o número de fluxos na fila.'],
        ['semWait incrementa s e bloqueia se s ficar positivo; semSignal decrementa s;', 'Os sentidos estão trocados: <code>semWait</code> decrementa (e bloqueia se s ficar negativo) e <code>semSignal</code> incrementa.'],
        ['ambas apenas testam o valor de s, sem alterá-lo;', 'As duas operações alteram s atomicamente. O semáforo funciona justamente por essa contagem.'],
        ['semSignal só pode ser executada pelo fluxo que executou o semWait correspondente;', 'Essa restrição é do mutex, que tem dono. Como o semáforo não tem essa restrição, ele também serve para sinalizar eventos entre fluxos diferentes.'],
        ['semWait bloqueia sempre, qualquer que seja o valor de s.', '<code>semWait</code> só bloqueia se s ficar negativo após o decremento. Com s positivo, o fluxo segue em frente.']
      ],
      c: 0
    },
    {
      nv: 2, aula: 'Aula 1 — projeto de cache; SMP e coerência',
      enun: 'Uma cache com política <em>write-back</em> atualiza a memória principal apenas quando o bloco é substituído. A consequência correta dessa escolha é que:',
      alt: [
        ['cada escrita gera tráfego imediato no barramento, tornando as escritas mais lentas;', 'Isso descreve o write-through, que escreve na memória a cada escrita.'],
        ['a política dispensa uma política de substituição de blocos;', 'Política de escrita e política de substituição são independentes. Com write-back a substituição até pesa mais, porque um bloco modificado precisa ser escrito ao sair.'],
        ['a taxa de acerto da cache aumenta automaticamente;', 'A política de escrita não muda a taxa de acerto. Ela muda o tráfego e o momento em que a memória é atualizada.'],
        ['a memória principal pode ficar temporariamente desatualizada, o que exige cuidado com DMA e com as caches dos demais processadores (coerência de cache);', 'O write-back é mais eficiente, mas abre uma janela em que a memória está velha. Isso é um problema real quando um módulo de DMA ou outro núcleo lê aquele bloco.'],
        ['a política só pode ser aplicada a caches de instruções.', 'Caches de instruções quase não recebem escritas. O write-back faz sentido justamente em caches de dados.']
      ],
      c: 3
    },
    {
      nv: 2, aula: 'Aula 2 — tolerância a falhas: métricas',
      enun: 'Um serviço tem MTTF = 2000 horas e MTTR = 10 horas. Sua disponibilidade A = MTTF/(MTTF + MTTR) é de aproximadamente:',
      alt: [
        ['95,0%', '95% exigiria um MTTR de cerca de 105 h. Com 10 h, A = 2000/2010 ≈ 99,5%.'],
        ['99,0%', '99% exigiria um MTTR de cerca de 20 h. Com 10 h, A ≈ 99,5%.'],
        ['99,5%', 'A = 2000/2010 ≈ 0,9950 ≈ 99,5%, entre a classe convencional (99%, ~3,7 dias parado por ano) e a de alta disponibilidade (99,9%, ~8,8 h).'],
        ['99,9%', '99,9% exigiria um MTTR de cerca de 2 h.'],
        ['99,99%', '99,99% exigiria um MTTR de cerca de 0,2 h (12 minutos).']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 3 — troca de modo × troca de processo',
      enun: 'Qual dos eventos abaixo provoca uma troca de modo <em>sem</em> provocar uma troca de processo?',
      alt: [
        ['um read() bloqueante em disco feito pelo processo corrente;', 'O <code>read()</code> bloqueante põe o processo em Bloqueado, e o SO precisa escolher outro: há troca de processo.'],
        ['a chamada exit() do processo corrente;', 'O <code>exit()</code> termina o processo, e outro precisa ser despachado: há troca de processo.'],
        ['o esgotamento da fatia de tempo do processo corrente;', 'Esgotar a fatia leva Executando → Pronto e o despacho de outro processo: há troca de processo.'],
        ['uma exceção fatal que termina o processo corrente;', 'O processo corrente deixa de existir, então há troca de processo.'],
        ['uma interrupção de relógio que não esgota o quantum: o kernel atualiza a contabilização e devolve a CPU ao mesmo processo.', 'Ganhar o controle não obriga o SO a trocar de processo. Toda troca de processo contém trocas de modo, mas a maioria das trocas de modo não vira troca de processo.']
      ],
      c: 4
    },
    {
      nv: 2, aula: 'Aula 4 — custos típicos',
      enun: 'Qual sequência está em ordem crescente de custo, segundo as ordens de grandeza vistas em aula (Linux atual)?',
      alt: [
        ['chamada de função < troca entre ULTs < chamada de sistema < troca entre KLTs do mesmo processo < troca de processo < criar thread < criar processo;', 'Função (ns), troca entre ULTs (dezenas a centenas de ns), chamada de sistema (centenas de ns), troca entre KLTs (~1 µs), troca de processo (alguns µs, mais caches frias), criar thread (dezenas de µs), criar processo (centenas de µs).'],
        ['chamada de função < chamada de sistema < troca entre ULTs < criar processo < criar thread < troca de processo < troca entre KLTs;', 'Trocar ULTs (sem entrar no kernel) custa menos que uma chamada de sistema, e criar processo é a operação mais cara, não uma intermediária.'],
        ['troca entre ULTs < chamada de função < troca de processo < chamada de sistema < criar thread < troca entre KLTs < criar processo;', 'A chamada de função é a mais barata de todas, e a troca de processo custa mais que uma chamada de sistema.'],
        ['chamada de sistema < chamada de função < troca entre KLTs < troca entre ULTs < troca de processo < criar processo < criar thread;', 'A chamada de sistema custa mais que a de função (há troca de modo), e criar thread custa menos que criar processo.'],
        ['todas essas operações têm custo da mesma ordem de grandeza (microssegundos).', 'Os custos vão de nanossegundos a centenas de microssegundos, várias ordens de grandeza. É essa diferença que explica as decisões de projeto.']
      ],
      c: 0
    },
    {
      nv: 3, aula: 'Aula 5 — leitores/escritores',
      enun: 'Na solução clássica de leitores/escritores com prioridade a leitores (semáforos <code>x</code> e <code>wsem</code> e o contador <code>nleitores</code>), é correto afirmar que:',
      alt: [
        ['todos os leitores executam semWait(wsem), um a um, antes de ler;', 'Só o primeiro leitor faz <code>semWait(wsem)</code> e só o último faz <code>semSignal(wsem)</code>. Os leitores do meio entram sem tocar em wsem.'],
        ['o primeiro leitor a chegar tranca wsem e o último a sair o libera; enquanto continuarem chegando leitores, nenhum escritor entra — há starvation dos escritores;', 'Os leitores do meio entram “de graça”, e <code>x</code> protege só o contador, numa seção crítica minúscula. O preço desta versão é a starvation dos escritores; a versão com prioridade a escritores inverte esse risco.'],
        ['leitores e escritores podem acessar o recurso simultaneamente, desde que haja apenas um escritor;', 'O escritor exige acesso exclusivo: nenhum leitor e nenhum outro escritor podem estar junto com ele.'],
        ['a solução garante ausência de starvation para as duas classes;', 'Esta versão sacrifica os escritores, que podem esperar para sempre enquanto chegarem leitores.'],
        ['x protege o acesso de escrita e wsem protege o contador de leitores.', 'Está invertida: <code>x</code> protege o contador <code>nleitores</code> e <code>wsem</code> protege o recurso contra a escrita concorrente.']
      ],
      c: 1
    },
    {
      nv: 3, aula: 'Aula 3 — copy-on-write',
      enun: 'Sobre o mecanismo de <em>copy-on-write</em> usado pelo <code>fork()</code> no Linux:',
      alt: [
        ['o fork() copia imediatamente toda a memória do pai, o que o torna caro;', 'É exatamente isso que o copy-on-write evita. O <code>fork()</code> atual é quase instantâneo.'],
        ['pai e filho passam a compartilhar permanentemente as mesmas páginas, inclusive para escrita;', 'O compartilhamento dura só até a primeira escrita. A semântica continua a de memórias separadas.'],
        ['nada é copiado em momento algum, e por isso as alterações do filho são vistas pelo pai;', 'A página é copiada na primeira escrita. O pai nunca vê o que o filho altera.'],
        ['pai e filho compartilham as mesmas páginas físicas marcadas como somente leitura; a cópia ocorre na primeira escrita, e apenas da página escrita — por isso o fork() é quase instantâneo;', 'Logo após o <code>fork()</code> nada foi copiado. Quando o filho faz <code>x = x + 1</code>, só a página de x é duplicada. Para o programa, a semântica continua a de memórias separadas.'],
        ['o mecanismo é usado apenas pelo exec(), não pelo fork().', 'O <code>exec()</code> descarta a imagem e carrega outro programa. O copy-on-write é do <code>fork()</code>, e combina bem com <code>fork()</code> + <code>exec()</code>, porque quase nada chega a ser copiado.']
      ],
      c: 3
    },
    {
      nv: 4, aula: 'Aula 5 — as quatro tentativas',
      enun: 'Considere a seguinte tentativa de garantir exclusão mútua por software entre dois processos. Qual é o defeito desta solução?',
      cod: '/* processo P0 */               /* processo P1 */\nflag[0] = true;                 flag[1] = true;\nwhile (flag[1]) {               while (flag[0]) {\n    flag[0] = false;                flag[1] = false;\n    /* pausa */                     /* pausa */\n    flag[0] = true;                 flag[1] = true;\n}                               }\n/* secao critica */             /* secao critica */\nflag[0] = false;                flag[1] = false;',
      alt: [
        ['não garante exclusão mútua: os dois processos podem entrar juntos na seção crítica;', 'A exclusão mútua está garantida: cada processo levanta a própria flag antes de testar a do outro e só entra se a do outro estiver baixa, então os dois nunca passam juntos.'],
        ['deadlock: os dois marcam a própria flag e ficam esperando para sempre, sem mudar de estado;', 'Os processos não ficam parados: baixam e levantam as flags o tempo todo. No deadlock nenhuma sequência dá certo; aqui qualquer mudança de ritmo quebra o ciclo.'],
        ['starvation de apenas um dos processos, decidida pelo escalonador;', 'O defeito não é um processo ser preterido: os dois podem ficar sem entrar ao mesmo tempo, em sincronia.'],
        ['nenhum defeito: é equivalente ao algoritmo de Peterson;', 'Falta a variável <code>turn</code> de desempate, que é o que faz Peterson (e Dekker) funcionar.'],
        ['livelock: os dois podem baixar e levantar as flags em sincronia indefinidamente — mudam de estado o tempo todo, mas nenhum entra na seção crítica.', 'É a quarta tentativa (“recuar e tentar de novo”), a “cortesia mútua”. O conserto é acrescentar um desempate, a variável <code>turn</code>, como fazem Dekker e Peterson.']
      ],
      c: 4
    },
    {
      nv: 4, aula: 'Aula 4 — dois níveis de estado; contornando o bloqueio das ULTs',
      enun: 'Um processo B tem duas threads de usuário puras (ULT): a thread 1 está Pronta e a thread 2 está Executando. A thread 2 executa um <code>read()</code> bloqueante. O que ocorre?',
      alt: [
        ['o kernel bloqueia o processo B inteiro; a biblioteca continua anotando a thread 2 como “Executando” e, embora a thread 1 esteja pronta, nenhuma das duas avança;', 'Há duas contabilidades de estado, a do kernel (sobre o processo) e a da biblioteca (sobre cada ULT), e nenhum nível avisa o outro. Saídas: multiprocesso, jacketing ou KLTs (o caminho dos sistemas reais).'],
        ['o kernel bloqueia apenas a thread 2 e escalona a thread 1;', 'O kernel não conhece as ULTs. Ele só enxerga o processo B, e é o processo que fica bloqueado.'],
        ['o kernel avisa a biblioteca, que troca para a thread 1;', 'Com ULTs puras o kernel não avisa a biblioteca de nada. Esse tipo de aviso (upcall) pertence a outros modelos, como as scheduler activations.'],
        ['o processo B permanece Executando, pois ULTs não geram chamadas de sistema;', 'ULTs fazem chamadas de sistema normalmente, e o <code>read()</code> é uma delas. O processo vai para Bloqueado.'],
        ['a thread 2 passa a Pronta e a thread 1 a Executando, sem qualquer envolvimento do kernel.', 'A biblioteca nem chega a executar: o processo inteiro foi bloqueado pelo kernel dentro do <code>read()</code>.']
      ],
      c: 0
    }
  ]
});
