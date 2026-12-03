/* Simulado 4 — Sistemas Operacionais — UNESP 2026/2 (Aulas 1–5). Formato: ver simulado-1.js */
window.SIMULADOS = window.SIMULADOS || [];
window.SIMULADOS.push({
  id: 's4',
  titulo: 'Simulado 4',
  curto: 'S4',
  descricao: 'Aulas 1–5: hardware, visão geral de SO, processos, threads, concorrência.',
  questoes: [
    {
      nv: 1, aula: 'Aula 1 — memória principal e módulos de E/S',
      enun: 'Sobre os módulos de E/S de um computador, é correto afirmar que:',
      alt: [
        ['são parte do processador e executam as instruções de E/S do programa;', 'Módulos de E/S são componentes separados, ligados ao barramento. As instruções de E/S são executadas pelo processador, que conversa com o módulo.'],
        ['armazenam permanentemente o programa em execução;', 'O programa fica na memória. O módulo de E/S faz a interface com os dispositivos.'],
        ['fazem a ponte entre o barramento e os dispositivos, possuem registradores próprios de dados e de estado (lidos e escritos pelo processador) e são eles que geram as interrupções de E/S;', 'É o papel do módulo de E/S: ponte entre barramento e dispositivo, com registradores de dados e de estado, e gerador das interrupções de E/S.'],
        ['só podem ser acessados pelo módulo de DMA;', 'O processador lê e escreve diretamente nos registradores do módulo (E/S programada e por interrupção). O DMA é uma técnica a mais.'],
        ['são voláteis e perdem seu conteúdo sem energia, como a memória principal.', 'Volatilidade é característica de memória. Não é o que define um módulo de E/S.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 1 — cache: o que acontece em uma leitura',
      enun: 'Em uma falta (<em>miss</em>) de leitura na cache:',
      alt: [
        ['apenas a palavra solicitada é trazida da memória principal;', 'Traz-se o bloco inteiro que contém a palavra, para aproveitar a localidade espacial.'],
        ['a cache é esvaziada por completo antes da nova leitura;', 'Sai só um bloco, o escolhido pela política de substituição. Esvaziar a cache jogaria fora toda a localidade acumulada.'],
        ['o processador passa a ler diretamente da memória até o fim do programa;', 'Depois da falta o bloco fica na cache, e os acessos seguintes voltam a tentar a cache normalmente.'],
        ['a palavra é entregue à CPU sem que nada seja armazenado na cache;', 'O bloco é guardado na cache. É isso que torna rápidos os próximos acessos a ele.'],
        ['o bloco inteiro que contém a palavra é lido da memória principal para uma linha da cache — explorando a localidade espacial — e, se a cache estiver cheia, a política de substituição (em geral LRU) escolhe o bloco que sai.', '“Verificar no nível rápido; em falta, buscar no lento e trazer em blocos”: o mesmo esquema reaparece na memória virtual (páginas) e no cache de disco.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 1 — multicore',
      enun: 'Por que a indústria migrou para processadores multicore?',
      alt: [
        ['porque os programas sequenciais passaram a executar mais rápido com vários núcleos;', 'É justamente o que não acontece: “o almoço grátis acabou”. Um programa sequencial não fica mais rápido com mais núcleos.'],
        ['porque aumentar a frequência de relógio esbarrou em consumo de potência e dissipação térmica (P ∝ f · V²), e replicar núcleos mais simples rende mais desempenho por watt;', 'Aumentar a frequência esbarrou na barreira de potência e calor. Vários núcleos mais simples dão mais desempenho por watt, desde que o software seja paralelo.'],
        ['porque a memória principal ficou mais rápida que o processador;', 'A memória continua bem mais lenta que o processador (o chamado “muro da memória”).'],
        ['porque os sistemas operacionais passaram a exigir um núcleo por processo;', 'O SO multiplexa muitos processos em cada núcleo. Não existe essa exigência.'],
        ['porque o custo dos transistores aumentou, inviabilizando núcleos complexos únicos.', 'O custo por transistor caiu. O limite foi potência e calor, não preço.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 2 — o SO como camada',
      enun: 'A visão do sistema operacional como <em>camada</em> significa que:',
      alt: [
        ['o SO executa em uma camada de hardware separada, inacessível aos programas;', 'O SO é software e executa na mesma CPU. A camada é de abstração, não de hardware.'],
        ['cada aplicação possui uma cópia privada do sistema operacional;', 'Há um único SO, compartilhado por todas as aplicações.'],
        ['as camadas são independentes e podem ser removidas sem efeito sobre as demais;', 'Cada camada usa os serviços da camada de baixo; remover uma quebra as que estão acima.'],
        ['cada camada esconde os detalhes da camada inferior e oferece uma abstração mais conveniente à superior: o SO transforma o hardware em uma máquina estendida, com processos, arquivos, memória “infinita” e E/S simples;', 'Hardware → sistema operacional → utilitários e bibliotecas → programas de aplicação, com um público diferente em cada nível.'],
        ['utilitários e bibliotecas fazem parte do kernel.', 'Utilitários e bibliotecas formam uma camada acima do kernel e executam em modo usuário.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 2 — as grandes conquistas conceituais',
      enun: 'As quatro “grandes conquistas conceituais” que estruturam todo SO moderno são:',
      alt: [
        ['processos; gerência de memória (espaços de endereçamento e memória virtual); proteção e segurança da informação; escalonamento e gerência de recursos;', 'São as quatro conquistas conceituais que organizam o restante da disciplina.'],
        ['interrupções, DMA, cache e multicore;', 'São mecanismos de hardware (Aula 1), e não conquistas conceituais do SO.'],
        ['monolítico, microkernel, híbrido e módulos carregáveis;', 'São arquiteturas de kernel.'],
        ['lote, multiprogramação, tempo compartilhado e tempo real;', 'São etapas da evolução histórica dos sistemas.'],
        ['fork, exec, wait e exit.', 'São chamadas de sistema de gerência de processos do UNIX.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 2 — Android',
      enun: 'Sobre o Android, é correto afirmar que:',
      alt: [
        ['é um sistema operacional escrito do zero, sem relação com o UNIX ou o Linux;', 'O Android é construído sobre o kernel Linux.'],
        ['usa um microkernel próprio, com drivers em modo usuário;', 'Usa o kernel Linux (monolítico modular), com extensões, e não um microkernel.'],
        ['abandona o isolamento por usuário do Linux em favor de um modelo de permissões no hardware;', 'É o contrário: reaproveita o isolamento por usuário do Linux, dando a cada app um UID diferente.'],
        ['executa cada aplicação em modo supervisor, para garantir desempenho gráfico;', 'Os apps executam em modo usuário. Rodá-los em modo supervisor destruiria a proteção.'],
        ['é construído sobre o kernel Linux (com extensões como binder para IPC, gerência agressiva de energia e low-memory killer), executa as aplicações em Java/Kotlin sobre o ART e faz cada aplicação rodar como um usuário Linux diferente.', 'É o exemplo perfeito de camadas: o mesmo kernel com outra “máquina estendida” por cima, e o isolamento multiusuário clássico reaproveitado para isolar apps.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 3 — a imagem do processo',
      enun: 'A imagem de um processo na memória é formada por:',
      alt: [
        ['apenas o código executável carregado do disco;', 'Faltam dados, pilha e PCB. O código sozinho é o programa.'],
        ['apenas o PCB mantido pelo sistema operacional;', 'O PCB faz parte da imagem, mas sem código, dados e pilha não há o que executar.'],
        ['PCB, pilha de usuário, espaço de endereçamento privado (programa e dados) e, quando houver, espaço compartilhado — podendo estar apenas parcialmente na memória em sistemas com memória virtual;', 'No UNIX há ainda uma pilha de kernel na imagem de cada processo, que permite ao kernel executar no contexto do processo que o chamou.'],
        ['o conjunto de todos os arquivos abertos pelo processo;', 'Arquivos abertos são recursos referenciados no PCB, e não a imagem do processo.'],
        ['o conteúdo dos registradores do processador, somente.', 'Os registradores (contexto) são salvos no PCB. A imagem inclui bem mais que isso.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 3 — término de processos',
      enun: 'Quando um processo termina (normalmente ou por erro), o que acontece imediatamente?',
      alt: [
        ['o PCB é apagado no mesmo instante e o PID fica livre;', 'O PCB não é apagado na hora: guarda o código de retorno e as estatísticas até que alguém os colete com <code>wait()</code>.'],
        ['o processo vai para o estado Saída: não executa mais, mas o SO mantém o PCB com o código de retorno e as estatísticas até que o pai (ou o próprio SO) os colete;', 'O término acontece em etapas, como a criação. No UNIX esse estado é o zumbi: memória e arquivos já foram liberados, mas o PCB espera o <code>wait()</code> do pai.'],
        ['o processo volta ao estado Novo, para ser reiniciado;', 'Um processo terminado não volta a Novo. Executar de novo cria um processo novo.'],
        ['todos os seus filhos são automaticamente promovidos a processos independentes antes de qualquer liberação;', 'Os filhos órfãos são adotados pelo PID 1 (init/systemd). Não existe “promoção” como etapa do término.'],
        ['o SO grava a imagem do processo em disco, por meio de swapping.', 'Swapping é suspensão de processos vivos. A memória de um processo que terminou é liberada.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 4 — estudo de caso: Windows',
      enun: 'No Windows, do ponto de vista de processos e threads:',
      alt: [
        ['o escalonador despacha processos, e as threads são gerenciadas por bibliotecas de usuário;', 'No Windows o escalonador despacha threads de kernel, e não processos.'],
        ['não há suporte nativo a multithreading desde o NT;', 'O Windows NT tem suporte nativo a threads desde o início.'],
        ['threads de um mesmo processo não podem executar em processadores diferentes;', 'Threads de um mesmo processo podem executar ao mesmo tempo em processadores diferentes.'],
        ['o processo é um objeto que funciona como contêiner de recursos (espaço virtual, token de acesso, lista de threads), toda execução se dá por threads de kernel e o escalonador despacha threads — nunca “processos”;', 'Os estados Standby (thread já escolhida para um processador) e Transition (pronta, mas com recurso indisponível) são refinamentos de Pronto.'],
        ['os estados de thread são exatamente os cinco estados clássicos, sem refinamentos.', 'O Windows refina os estados com Standby e Transition, entre outros.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 4 — estudo de caso: Linux',
      enun: 'No Linux, a relação interna entre processos e threads é que:',
      alt: [
        ['não há distinção interna: tudo é uma task (task_struct), criada por clone() com flags que determinam o que será compartilhado — compartilhar nada equivale a fork(); compartilhar memória, arquivos e sinais produz o comportamento de thread;', 'Um mecanismo, dois conceitos. O processo é o grupo de tasks com o mesmo tgid (o que <code>getpid()</code> devolve), e o pid de cada task aparece como LWP em <code>ps -eLf</code>.'],
        ['threads são implementadas inteiramente em espaço de usuário, pela biblioteca C;', 'As pthreads do Linux (NPTL) são KLTs criadas com <code>clone()</code>, e não ULTs.'],
        ['cada thread possui sua própria task_struct e sua própria tabela de páginas;', 'Cada thread tem sua <code>task_struct</code>, mas as threads de um processo compartilham a mesma tabela de páginas (a mesma <code>mm_struct</code>).'],
        ['o kernel mantém estruturas distintas e incompatíveis para processos e para threads;', 'Processos e threads usam a mesma estrutura (<code>task_struct</code>). Muda só o que é compartilhado.'],
        ['o Linux não suporta threads POSIX.', 'O Linux suporta pthreads por meio da NPTL.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 5 — vocabulário da concorrência; Aula 4 — a corrida de dados',
      enun: 'Uma operação atômica é:',
      alt: [
        ['qualquer operação que caiba em uma única linha de código-fonte;', 'É a armadilha clássica: <code>total += parcial</code> cabe numa linha, mas são três passos (ler, somar, escrever) e, portanto, podem ser intercalados.'],
        ['qualquer operação executada em modo supervisor;', 'Executar em modo supervisor não impede interrupções nem o acesso concorrente de outros núcleos.'],
        ['uma operação que não acessa a memória principal;', 'Atomicidade não depende de acessar ou não a memória. As operações atômicas típicas, como o compare-and-swap, acessam memória.'],
        ['uma operação cujo resultado é sempre o mesmo, independentemente dos dados;', 'Isso descreve outra propriedade (ser constante ou determinística), e não atomicidade.'],
        ['uma sequência de uma ou mais instruções que ocorre de forma indivisível (“tudo ou nada”), sem interrupção e sem expor estados intermediários a outros fluxos.', 'Atomicidade é indivisibilidade: ou a sequência acontece inteira, ou não acontece, e nenhum outro fluxo enxerga um estado intermediário.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 5 — soluções de hardware',
      enun: 'Sobre a instrução atômica <code>compare_and_swap</code>, é correto afirmar que:',
      alt: [
        ['só funciona em uniprocessadores, pois depende de desabilitar interrupções;', 'Desabilitar interrupções é outra técnica. O CAS é uma instrução atômica de hardware e funciona em multiprocessadores.'],
        ['lê, testa e altera uma posição de memória em um único passo indivisível; vale para qualquer número de processos e de núcleos, mas, usada diretamente numa trava, ainda implica espera ocupada;', 'É a peça que faltava à “segunda tentativa” de solução por software (entre olhar e marcar cabia outro processo) e o tijolo dos mecanismos de alto nível. Mas não organiza a espera: não há fila, entra quem executar a instrução primeiro.'],
        ['é uma chamada de sistema oferecida pelo kernel, e não uma instrução do processador;', 'É uma instrução do processador (no x86, <code>CMPXCHG</code>), executável em modo usuário.'],
        ['elimina a possibilidade de starvation, pois mantém uma fila de espera;', 'O CAS não tem fila: entra quem executar primeiro, e um processo azarado pode ficar sempre de fora.'],
        ['dispensa qualquer mecanismo de mais alto nível, como mutexes e semáforos.', 'O CAS é a base sobre a qual se constroem os mecanismos de alto nível, que acrescentam filas e bloqueio.']
      ],
      c: 1
    },
    {
      nv: 2, aula: 'Aula 1 — interrupções múltiplas: prioridades',
      enun: 'Um sistema trata interrupções por níveis de prioridade, com impressora < disco < rede. Um programa de usuário é interrompido pela impressora; durante o tratamento dessa interrupção chega uma interrupção da rede e, enquanto esta é tratada, chega uma do disco. A ordem em que os tratadores <em>terminam</em> é:',
      alt: [
        ['impressora, rede, disco;', 'A impressora tem a menor prioridade: seu tratador é preemptado e é o último a terminar.'],
        ['disco, rede, impressora;', 'O disco tem prioridade menor que a rede, então não preempta o tratador da rede: só começa depois que ele termina.'],
        ['rede, disco, impressora — e só então o programa de usuário é retomado;', 'A rede preempta o tratador da impressora (tratamento aninhado). O disco, de prioridade menor que a rede, fica pendente e é atendido quando a rede termina, antes de a impressora ser retomada.'],
        ['impressora, disco, rede;', 'Inverte as prioridades: o tratador de maior prioridade (rede) termina primeiro.'],
        ['rede, impressora, disco.', 'Quando a rede termina, o disco está pendente e tem prioridade maior que a impressora, então é atendido antes de ela ser retomada.']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 2 — quanto rende a multiprogramação',
      enun: 'Considerando U ≈ 1 − p<sup>n</sup> com p = 0,5, qual é o <em>menor</em> número n de programas na memória para que a utilização da CPU atinja pelo menos 90%?',
      alt: [
        ['2', 'n = 2 dá 1 − 0,25 = 75%.'],
        ['3', 'n = 3 dá 1 − 0,125 = 87,5%, abaixo de 90%.'],
        ['5', 'n = 5 atinge 96,9%, mas não é o menor: n = 4 já dá 93,75%.'],
        ['4', 'n = 3 dá 87,5% (insuficiente) e n = 4 dá 1 − 0,0625 = 93,75%. Logo n = 4.'],
        ['8', 'Atinge os 90%, mas está longe de ser o menor n.']
      ],
      c: 3
    },
    {
      nv: 2, aula: 'Aula 3 — fork(); o custo do fork() e a fork bomb',
      enun: 'Um programa executa dois <code>fork()</code> consecutivos, sem <code>exec()</code> e sem <code>exit()</code> entre eles e sem testar o valor de retorno. Quantos processos existem ao final (contando o original)?',
      alt: [
        ['4', 'Após o primeiro <code>fork()</code> há 2 processos; os dois executam o segundo, e cada um gera um filho: 2 × 2 = 4. É o raciocínio por trás da fork bomb, um crescimento exponencial que esgota a tabela de processos.'],
        ['2', 'Seria o caso de um único <code>fork()</code>. O segundo é executado pelos dois processos.'],
        ['3', 'Seria o resultado se só o pai executasse o segundo <code>fork()</code>. Como não há teste do retorno, o filho também o executa.'],
        ['5', 'O crescimento é 2<sup>k</sup> para k chamadas: com 2 chamadas são 4 processos.'],
        ['8', '8 = 2³ corresponde a três <code>fork()</code> consecutivos.']
      ],
      c: 0
    },
    {
      nv: 2, aula: 'Aula 4 — contornando o bloqueio das ULTs',
      enun: 'A técnica de <em>jacketing</em>, no contexto de threads de usuário, consiste em:',
      alt: [
        ['criar um processo para cada thread da aplicação;', 'Isso é a solução multiprocesso (dividir a aplicação em processos), outra das saídas possíveis.'],
        ['mapear cada ULT em uma KLT distinta;', 'Isso é usar KLTs (modelo 1:1), a saída adotada pelos sistemas reais.'],
        ['executar as threads em modo supervisor para evitar bloqueios;', 'Threads de aplicação não executam em modo supervisor, e isso nem evitaria o bloqueio.'],
        ['reservar uma pilha de kernel para cada thread de usuário;', 'Pilha de kernel por thread é custo das KLTs, e não tem relação com o jacketing.'],
        ['embrulhar a chamada de sistema bloqueante em uma versão não bloqueante: o “casaco” primeiro verifica se o dispositivo está pronto e, se não estiver, a biblioteca troca para outra ULT e tenta de novo depois.', 'É a solução 2 para o bloqueio das ULTs. A 1 é dividir em processos, e a 3, adotada pelos sistemas reais, é usar KLTs.']
      ],
      c: 4
    },
    {
      nv: 3, aula: 'Aula 3 — suspensão na prática: e no Linux?',
      enun: 'O <code>ps</code> do Linux não exibe um estado “suspenso por swapping”, previsto no modelo de sete estados. A explicação correta é:',
      alt: [
        ['o Linux não implementa memória secundária para troca (swap);', 'O Linux usa área de swap normalmente.'],
        ['o Linux não move processos inteiros para o disco: ele usa paginação, retirando de circulação as páginas menos usadas de qualquer processo — assim, um processo pode ter metade das páginas no swap e continuar aparecendo como R ou S; o modelo de sete estados descreve o swapping clássico, de processo inteiro;', 'A suspensão pedida pelo usuário é o estado T (Ctrl+Z, <code>kill -STOP</code>). Para ver quanto de um processo está no disco: <code>grep VmSwap /proc/&lt;PID&gt;/status</code>. Valores si/so sempre altos em <code>vmstat 1</code> indicam thrashing.'],
        ['o estado existe, mas só aparece com a opção ps -e;', 'Esse estado não existe no <code>ps</code>, com nenhuma opção. <code>-e</code> só seleciona todos os processos.'],
        ['processos suspensos são sempre mostrados como Z (zumbi);', 'Z é zumbi: um processo que terminou e espera o <code>wait()</code>.'],
        ['o estado foi eliminado porque o Linux só executa em sistemas com memória suficiente.', 'O Linux recorre ao swap quando a memória falta. O que muda é a granularidade: páginas, e não processos inteiros.']
      ],
      c: 1
    },
    {
      nv: 3, aula: 'Aula 5 — os cinco erros clássicos com semáforos',
      enun: 'Em uma revisão de código encontram-se dois problemas: (i) a lista compartilhada é atualizada com mutex no módulo A, mas outro módulo a acessa por outro caminho, sem a trava; (ii) para “garantir”, o desenvolvedor passou a travar uma função inteira de 200 linhas, da qual apenas 3 tocam a lista. O diagnóstico correto é:',
      alt: [
        ['(i) é inofensivo, pois leituras não precisam de proteção; (ii) é a prática recomendada;', 'Se há escrita em algum lugar (no módulo A), uma leitura sem trava já é condição de corrida. E travar 200 linhas por causa de 3 não é a prática recomendada.'],
        ['(i) e (ii) são casos de deadlock;', 'Nenhum dos dois envolve espera circular por travas.'],
        ['(i) é “proteger o código errado”: a seção crítica protege dados, não linhas de código, e o acesso pelo outro caminho é uma condição de corrida; (ii) é “seção crítica grande demais”: o programa fica correto, mas serializa trabalho que poderia ser paralelo, corroendo o ganho de desempenho (Amdahl);', 'São dois dos cinco erros clássicos com travas. (ii) é erro de desempenho, e não de correção: sincroniza-se certo primeiro e rápido depois, travando o mínimo necessário.'],
        ['(i) causa livelock e (ii) causa starvation;', 'Não há fluxos mudando de estado sem progredir, nem fluxo preterido indefinidamente.'],
        ['ambos se resolvem substituindo o mutex por um spinlock.', 'Um spinlock não resolve (i), porque o outro caminho continuaria sem trava, e piora (ii), porque as threads ficariam girando durante 200 linhas.']
      ],
      c: 2
    },
    {
      nv: 4, aula: 'Aula 5 — troca de mensagens; exclusão mútua com mensagens',
      enun: 'Considere a implementação de exclusão mútua por troca de mensagens, com uma caixa postal <code>mutex</code> criada contendo uma mensagem. A análise correta deste esquema é:',
      cod: 'processo_i() {\n  while (true) {\n    receive(mutex, msg);       /* pega a ficha */\n    /* secao critica */\n    send(mutex, msg);          /* devolve a ficha */\n    /* resto */\n  }\n}',
      alt: [
        ['não funciona: troca de mensagens não é capaz de garantir exclusão mútua;', 'Funciona: como há uma única mensagem, só um processo pode tê-la de cada vez.'],
        ['funciona apenas para dois processos, como o algoritmo de Peterson;', 'Funciona para qualquer número de processos: todos disputam a mesma ficha.'],
        ['funciona, mas apenas em máquinas com memória compartilhada;', 'É o contrário: o esquema dispensa memória compartilhada e funciona até entre máquinas diferentes.'],
        ['a mensagem funciona como uma ficha (token): quem a tem, entra; o receive bloqueante faz o papel de semWait e o send, de semSignal. Com n fichas na caixa, obtém-se o equivalente a um semáforo de contagem, e o esquema vale também entre máquinas distintas;', 'Mensagens são tão expressivas quanto semáforos: escolher entre eles é questão de acoplamento, não de poder. Como não há memória compartilhada, o esquema serve também para sistemas distribuídos e microkernels.'],
        ['funciona, mas provoca espera ocupada em todos os processos que aguardam a ficha.', 'O <code>receive</code> é bloqueante: quem espera fica bloqueado, sem consumir CPU.']
      ],
      c: 3
    },
    {
      nv: 4, aula: 'Aula 4 — os três modelos no vocabulário de hoje; o preço de cada KLT',
      enun: 'Depois de o modelo 1:1 (uma KLT por thread da aplicação) ter se firmado em Linux, Windows e macOS, voltaram a aparecer modelos M:N — goroutines, async/await, virtual threads. A razão técnica dessa volta é:',
      alt: [
        ['cada KLT exige a própria pilha de kernel (da ordem de 16 KiB no x86-64), memória não paginável por thread: esse teto inviabiliza centenas de milhares de tarefas concorrentes, e por isso voltou-se a empilhar ULTs baratas sobre um pool de KLTs;', 'O 1:1 venceu porque resolve o bloqueio e aproveita o multicore, e essas vantagens continuam valendo. Por isso as ULTs modernas rodam sobre um pool de KLTs: é o M:N de novo, com outro nome.'],
        ['os kernels modernos deixaram de escalonar threads individualmente;', 'Os kernels continuam escalonando threads individualmente. O M:N roda por cima de um pool de KLTs.'],
        ['o modelo 1:1 nunca permitiu paralelismo real em multicore;', 'O 1:1 sempre deu paralelismo real, e esse foi um dos motivos de ter vencido.'],
        ['as instruções atômicas tornaram o escalonamento pelo kernel desnecessário;', 'Instruções atômicas são a base da sincronização. Não substituem o escalonador.'],
        ['o modelo M:N elimina a necessidade de sincronização entre as tarefas.', 'Goroutines e afins compartilham memória e continuam precisando de sincronização (mutexes, canais).']
      ],
      c: 0
    }
  ]
});
