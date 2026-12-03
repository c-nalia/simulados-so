/* Simulado 1 — Sistemas Operacionais — UNESP 2026/2 (Aulas 1–5)
 * Formato de cada questão:
 *   nv   nível (1 fácil, 2 intermediário, 3 avançado, 4 super avançado)
 *   aula aula de origem (conforme o gabarito)
 *   enun enunciado (aceita HTML simples)
 *   cod  trecho de código opcional
 *   alt  [texto da alternativa, explicação de por que está certa ou errada]
 *   c    índice da alternativa correta (0 = a, 1 = b, ...)
 */
window.SIMULADOS = window.SIMULADOS || [];
window.SIMULADOS.push({
  id: 's1',
  titulo: 'Simulado 1',
  curto: 'S1',
  descricao: 'Aulas 1–5: hardware, visão geral de SO, processos, threads, concorrência.',
  questoes: [
    {
      nv: 1, aula: 'Aula 1 — registradores de controle e estado',
      enun: 'No ciclo de busca, o processador lê da memória a instrução a ser executada e a coloca no IR. Qual registrador guarda o endereço dessa próxima instrução?',
      alt: [
        ['IR (Instruction Register)', 'O IR recebe a instrução já buscada, ou seja, o conteúdo dela, e não o seu endereço.'],
        ['MBR (Memory Buffer Register)', 'O MBR guarda o dado lido da memória ou a ser escrito nela. É conteúdo, não o endereço da próxima instrução.'],
        ['PC (Program Counter)', 'O PC contém o endereço da próxima instrução a ser buscada. Depois da busca ele é incrementado, ou alterado por um desvio.'],
        ['AC (acumulador)', 'O acumulador é um registrador de dados: guarda operandos e resultados temporários das operações aritméticas.'],
        ['MAR (Memory Address Register)', 'O MAR guarda o endereço do próximo acesso à memória, seja leitura ou escrita. Na busca ele recebe uma cópia do PC, mas quem mantém o endereço da próxima instrução de um ciclo para o outro é o PC.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 1 — ciclo de instrução com interrupções',
      enun: 'Sobre o estágio de interrupção acrescentado ao ciclo de instrução, é correto afirmar que:',
      alt: [
        ['o processador abandona a instrução em curso assim que o sinal chega, para reduzir a latência de atendimento;', 'A interrupção nunca corta uma instrução ao meio. O processador só a reconhece no estágio de interrupção, depois que a instrução corrente termina, e é isso que mantém o estado da máquina consistente.'],
        ['o processador verifica se há interrupção pendente ao final de cada instrução, de modo que a instrução corrente sempre termina;', 'O estágio de interrupção fica depois do estágio de execução: terminada a instrução, o processador verifica se há interrupção pendente e, se houver, desvia para o tratador.'],
        ['o tratador executa em modo usuário, com os mesmos privilégios do programa interrompido;', 'O tratador é código do SO e executa em modo supervisor. O desvio para ele inclui a troca de modo.'],
        ['o hardware salva automaticamente todos os registradores do processador antes de desviar para o tratador;', 'O hardware salva automaticamente só o mínimo, PSW e PC. Os demais registradores são salvos pelo próprio tratador, se ele for usá-los.'],
        ['uma interrupção que chega com as interrupções desabilitadas é descartada pelo hardware.', 'Com as interrupções desabilitadas, o sinal fica pendente e é atendido assim que elas forem reabilitadas. Não é descartado.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 1 — técnicas de E/S e DMA',
      enun: 'Um bloco de 512 palavras é transferido de um disco para a memória principal. Quantas interrupções o processador atende, respectivamente, com E/S por interrupção e com DMA?',
      alt: [
        ['1 e 512', 'Está invertida. Na E/S por interrupção a CPU participa de cada palavra (512 interrupções); no DMA ela só é avisada no final (1 interrupção).'],
        ['512 e 512', 'O DMA existe justamente para não interromper a CPU a cada palavra: o controlador transfere o bloco sozinho e interrompe uma única vez.'],
        ['1 e 1', 'Na E/S por interrupção, cada palavra transferida gera uma interrupção, porque é a CPU quem move os dados palavra a palavra.'],
        ['512 e 1', 'Na E/S por interrupção a CPU participa de cada palavra transferida (512 interrupções). No DMA o controlador transfere o bloco inteiro e interrompe uma única vez, no final.'],
        ['256 e 1', 'Nada no enunciado agrupa duas palavras por interrupção. É uma interrupção por palavra, logo 512.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 2 — o SO como gerente de recursos',
      enun: 'Perguntou-se em aula: “o sistema operacional está em execução neste instante?”. A resposta correta, com a devida justificativa, é:',
      alt: [
        ['não — o SO executa apenas durante o boot e depois sai da memória;', 'O kernel fica residente na memória depois do boot. Ele não “sai”, apenas não executa o tempo todo.'],
        ['não — o kernel só executa quando invocado: por uma interrupção, uma exceção ou uma chamada de sistema;', 'O SO é um programa como os outros: entrega o controle aos programas de usuário e o retoma por mecanismos de hardware (temporizador, interrupções, modo dual). Fica residente, mas só executa quando invocado.'],
        ['sim — o SO executa continuamente em um processador reservado a ele;', 'Num sistema de propósito geral não há processador reservado ao SO. Ele usa a mesma CPU que os programas e a retoma por interrupções, exceções e chamadas de sistema.'],
        ['sim — o SO é um processo de prioridade mínima, escalonado sempre que a CPU fica ociosa;', 'O kernel não é um processo escalonado. Ele ganha a CPU por interrupções, exceções e chamadas de sistema, e não por ser escolhido quando a CPU fica ociosa.'],
        ['não — o SO reside no disco e é carregado a cada pedido de serviço.', 'O kernel não é recarregado do disco a cada pedido: permanece na memória principal desde o boot.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 2 — kernel, modo dual e chamadas de sistema',
      enun: 'O que faz da chamada de sistema um mecanismo seguro de acesso aos serviços do kernel?',
      alt: [
        ['o programa de usuário passa a executar com os privilégios do kernel durante toda a chamada;', 'O programa de usuário nunca ganha privilégios. Quem executa em modo supervisor é o código do kernel, a partir de um ponto que o próprio kernel definiu.'],
        ['a chamada é um desvio comum (jump) para o endereço da rotina desejada do kernel;', 'Um desvio comum deixaria o programa escolher qualquer endereço do kernel e ainda continuaria em modo usuário. Não haveria proteção alguma.'],
        ['o kernel verifica, a cada instrução do programa de usuário, se ela é privilegiada;', 'Quem recusa instruções privilegiadas em modo usuário é o hardware, pelo bit de modo do PSW. Se o kernel inspecionasse instrução por instrução, tudo ficaria lentíssimo.'],
        ['a chamada executa inteiramente em modo usuário, sem troca de modo;', 'Toda chamada de sistema troca de modo (usuário → supervisor e de volta). Sem isso o kernel não poderia executar operações privilegiadas em nome do programa.'],
        ['a chamada usa uma instrução de trap que troca para modo supervisor e desvia para um ponto fixo definido pelo kernel — o programa não escolhe o destino do desvio.', 'O programa pede um serviço, mas não escolhe para onde o processador pula. O trap troca o modo e desvia para um ponto fixo do kernel, e só então o código privilegiado executa.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 2 — arquiteturas de kernel',
      enun: 'Qual característica distingue um microkernel de um kernel monolítico?',
      alt: [
        ['serviços como drivers e sistemas de arquivos executam como processos servidores em modo usuário, comunicando-se por IPC;', 'No microkernel ficam no núcleo apenas IPC, escalonamento básico e gerência mínima de memória. O resto vira servidor em modo usuário, e o núcleo atua como roteador de mensagens.'],
        ['todo o código do SO executa em modo supervisor, em um único espaço de endereçamento;', 'Isso descreve o kernel monolítico, o oposto do microkernel.'],
        ['o kernel não pode ser estendido em tempo de execução;', 'Não é isso que distingue as duas arquiteturas. O Linux, que é monolítico, carrega módulos em tempo de execução, e um microkernel ganha serviços quando se iniciam novos servidores.'],
        ['o escalonamento de processos é feito em modo usuário, por uma biblioteca;', 'No microkernel o escalonamento básico fica justamente dentro do núcleo, ao lado do IPC e da gerência mínima de memória.'],
        ['as chamadas de sistema são substituídas pelo acesso direto do programa ao hardware.', 'Nenhuma das duas arquiteturas dá acesso direto ao hardware. Chamadas de sistema ou mensagens IPC continuam sendo a porta de entrada.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 3 — o que é um processo',
      enun: 'Qual afirmação distingue corretamente programa de processo?',
      alt: [
        ['são sinônimos: “processo” é o nome do programa depois de compilado;', 'Não são sinônimos. O programa compilado continua sendo um arquivo passivo; o processo só existe quando ele é carregado e posto para executar, com PCB e recursos.'],
        ['o processo é a entidade passiva, gravada no disco; o programa é a entidade ativa;', 'Está invertida. O programa é a entidade passiva (no disco); o processo é a ativa (em execução).'],
        ['o programa é passivo (código no disco); o processo é a instância em execução, com contexto e recursos — e um mesmo programa pode originar vários processos simultâneos;', 'O programa é a receita e o processo é o preparo. Processo = código + dados + PCB, e dois terminais rodando o mesmo programa são dois processos.'],
        ['cada programa corresponde a exatamente um processo, pois o SO impede duas instâncias do mesmo código;', 'Um mesmo programa pode originar vários processos simultâneos, como várias janelas do mesmo editor ou vários shells.'],
        ['o processo é formado apenas por código e dados, sem estruturas de controle mantidas pelo SO.', 'O PCB, estrutura de controle mantida pelo SO, faz parte do processo. Sem ele o SO não teria como gerenciá-lo.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 3 — as transições que importam',
      enun: 'No modelo de cinco estados não existe a transição direta Bloqueado → Executando. A razão é que:',
      alt: [
        ['um processo bloqueado perde seu PCB e precisa ser recriado;', 'O PCB acompanha o processo durante toda a vida, inclusive quando bloqueado. É nele que fica registrado o evento aguardado.'],
        ['o processo bloqueado está necessariamente no disco e precisa ser carregado antes;', 'Bloqueado, no modelo de cinco estados, significa na memória. Estar no disco corresponde aos estados suspensos do modelo de sete estados.'],
        ['a transição existe, mas apenas em sistemas de tempo real;', 'A transição não existe nos modelos estudados. Mesmo com alta prioridade o processo passa por Pronto, e é o despachante quem o coloca na CPU (ainda que de imediato).'],
        ['a ocorrência do evento apenas torna o processo apto a executar: ele volta à fila de prontos e só o despachante lhe entrega a CPU;', 'Quem acorda não “fura a fila”: volta a Pronto. Pela mesma lógica não existe Pronto → Bloqueado, porque só quem está na CPU pode pedir E/S.'],
        ['o processo precisa reiniciar sua execução desde o começo após o desbloqueio.', 'O processo retoma do ponto onde parou, graças ao contexto salvo no PCB.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 3 — chamado uma vez, retorna duas vezes',
      enun: 'O <code>fork()</code> é chamado uma vez e retorna duas. Os valores devolvidos são:',
      alt: [
        ['0 no pai e o PID do pai no filho;', 'É o contrário: o filho recebe 0 e o pai recebe o PID do filho. Para saber o PID do pai, o filho usa <code>getppid()</code>.'],
        ['o PID do filho no pai e 0 no filho; −1 quando o processo não pôde ser criado;', 'Pai e filho só se distinguem pelo valor de retorno. O filho descobre o próprio PID com <code>getpid()</code> e o do pai com <code>getppid()</code>; −1 indica falha.'],
        ['o PID do filho nos dois processos;', 'Se os dois recebessem o mesmo valor, não haveria como distinguir pai e filho depois do <code>fork()</code>.'],
        ['1 no pai e 0 no filho;', 'O pai recebe o PID do filho, que em geral não é 1. O PID 1 é do init/systemd.'],
        ['0 nos dois processos, pois pai e filho são idênticos.', 'Pai e filho são cópias, mas o valor de retorno é justamente o que os diferencia.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 4 — o que pertence a quem; PCB e TCB',
      enun: 'Em um processo multithread, o que é privativo de cada thread?',
      alt: [
        ['o espaço de endereçamento e a tabela de páginas;', 'O espaço de endereçamento, e com ele a tabela de páginas, é do processo e é compartilhado por todas as threads. É por isso que elas se comunicam pela memória.'],
        ['a tabela de arquivos abertos e o diretório corrente;', 'Arquivos abertos e diretório corrente pertencem ao processo. Se uma thread abre um arquivo, as outras enxergam o descritor.'],
        ['as credenciais e os privilégios de acesso;', 'Credenciais e privilégios formam a identidade do processo e são comuns a todas as suas threads.'],
        ['as variáveis globais do programa;', 'Variáveis globais estão no espaço de endereçamento compartilhado, e é exatamente por isso que exigem sincronização.'],
        ['o contexto do processador (PC, registradores), a pilha e o bloco de controle da thread (TCB).', 'O processo continua dono dos recursos (memória, arquivos, identidade); a thread é a unidade de execução e por isso tem contexto, pilha e TCB próprios.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 4 — ULT × KLT',
      enun: 'Qual é a desvantagem característica de threads de usuário (ULT) puras?',
      alt: [
        ['uma chamada de sistema bloqueante feita por uma thread bloqueia o processo inteiro, inclusive as threads que estavam prontas;', 'Como o kernel não enxerga as ULTs, ele bloqueia o processo todo. A outra grande desvantagem é não haver paralelismo real em multicore.'],
        ['cada troca de thread exige uma troca de modo para o kernel;', 'Isso é característico das KLTs. Nas ULTs a troca é feita pela biblioteca em modo usuário, sem entrar no kernel, e essa é a vantagem delas.'],
        ['exigem suporte explícito do sistema operacional para funcionar;', 'As ULTs funcionam em qualquer SO, mesmo sem suporte a threads, porque a biblioteca faz tudo em espaço de usuário. Quem exige suporte do kernel são as KLTs.'],
        ['cada thread consome uma pilha de kernel não paginável;', 'Pilha de kernel por thread é um custo das KLTs. As ULTs vivem apenas em espaço de usuário.'],
        ['o escalonamento das threads não pode ser adaptado à aplicação.', 'É o contrário: com ULTs o escalonamento é feito pela biblioteca e pode ser adaptado à aplicação. Isso é uma vantagem.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 5 — vocabulário da concorrência',
      enun: 'Uma condição de corrida é a situação em que:',
      alt: [
        ['dois processos ficam bloqueados indefinidamente, cada um esperando algo que só o outro pode liberar;', 'Isso é deadlock (impasse).'],
        ['um processo pronto para executar é sistematicamente preterido pelo escalonador;', 'Isso é starvation (inanição).'],
        ['vários fluxos acessam concorrentemente dados compartilhados (com pelo menos uma escrita) e o resultado passa a depender da ordem ou do instante relativo da execução;', 'É a definição de condição de corrida: acesso concorrente a dado compartilhado, com ao menos uma escrita, e resultado dependente da intercalação.'],
        ['vários fluxos mudam de estado continuamente, em resposta uns aos outros, sem realizar trabalho útil;', 'Isso é livelock.'],
        ['um fluxo permanece indefinidamente dentro da sua seção crítica.', 'Isso viola o requisito de permanência finita na seção crítica. Não é a definição de condição de corrida.']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 1 — desempenho de uma memória de dois níveis',
      enun: 'Uma memória de dois níveis tem T<sub>1</sub> = 5 ns (cache) e T<sub>2</sub> = 60 ns (memória principal); em caso de falta paga-se T<sub>1</sub> + T<sub>2</sub>. Com taxa de acerto H = 0,90, o tempo médio de acesso é:',
      alt: [
        ['9,5 ns', 'Não sai da fórmula. O correto é T<sub>m</sub> = H·T<sub>1</sub> + (1 − H)(T<sub>1</sub> + T<sub>2</sub>) = 0,90 × 5 + 0,10 × 65 = 11,0 ns.'],
        ['11,0 ns', 'T<sub>m</sub> = H·T<sub>1</sub> + (1 − H)(T<sub>1</sub> + T<sub>2</sub>) = 0,90 × 5 + 0,10 × 65 = 4,5 + 6,5 = 11,0 ns.'],
        ['10,5 ns', 'É o resultado de cobrar só T<sub>2</sub> na falta (0,90 × 5 + 0,10 × 60). O enunciado diz que na falta se paga T<sub>1</sub> + T<sub>2</sub> = 65 ns.'],
        ['6,5 ns', '6,5 ns é apenas a parcela das faltas (0,10 × 65). Falta somar a parcela dos acertos (0,90 × 5 = 4,5 ns).'],
        ['60,5 ns', 'Ficaria perto do tempo da memória principal, como se a cache quase não ajudasse. Mas 90% dos acessos são atendidos pela cache em 5 ns.']
      ],
      c: 1
    },
    {
      nv: 2, aula: 'Aula 2 — quanto rende a multiprogramação',
      enun: 'Pelo modelo simplificado de multiprogramação U ≈ 1 − p<sup>n</sup>, com cada programa passando p = 0,8 do tempo esperando E/S e n = 3 programas na memória, a utilização aproximada da CPU é:',
      alt: [
        ['20%', '20% é a utilização com um único programa (1 − 0,8). Com três programas, a CPU só fica ociosa quando os três esperam E/S ao mesmo tempo.'],
        ['80%', '80% é p, a fração do tempo que cada programa passa em E/S. Não é a utilização.'],
        ['67%', 'Não sai da fórmula: 1 − 0,8³ = 1 − 0,512 = 0,488.'],
        ['49%', 'U ≈ 1 − 0,8³ = 1 − 0,512 = 0,488 ≈ 49%. Com n = 1 seriam só 20%.'],
        ['88%', '88% seria 1 − 0,5³ (com p = 0,5). Com p = 0,8 o resultado é 49%.']
      ],
      c: 3
    },
    {
      nv: 2, aula: 'Aula 3 — modelo de sete estados',
      enun: 'No modelo de sete estados, um processo está em Bloqueado/Suspenso e o evento que ele aguardava finalmente ocorre, mas a memória principal continua escassa. O processo passa para:',
      alt: [
        ['Bloqueado', 'Ir para Bloqueado exigiria trazê-lo à memória, e a memória continua escassa. Além disso o evento já ocorreu, então ele nem está mais bloqueado.'],
        ['Executando', 'Um processo no disco não pode executar: antes precisa voltar à memória (Pronto) e ser despachado.'],
        ['Pronto/Suspenso', 'A transição “evento ocorre” leva de Bloqueado/Suspenso a Pronto/Suspenso. O processo continua no disco, mas o SO já sabe, sem examinar ninguém, que ele pode executar quando voltar à memória. É exatamente a vantagem de ter dois estados suspensos.'],
        ['Novo', 'Novo é o estado de admissão de processos recém-criados. Um processo que já existe não volta a ele.'],
        ['permanece em Bloqueado/Suspenso até ser trazido de volta à memória', 'O evento muda a situação do processo, que deixa de esperar algo, e o modelo registra isso indo para Pronto/Suspenso. Mantê-lo em Bloqueado/Suspenso faria o SO perder essa informação.']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 4 — lei de Amdahl',
      enun: 'Um programa tem fração paralelizável f = 0,90. Pela lei de Amdahl, o ganho de velocidade com N = 4 processadores é de aproximadamente:',
      alt: [
        ['3,1×', 'S = 1/[(1 − f) + f/N] = 1/(0,10 + 0,225) = 1/0,325 ≈ 3,1×. Com N → ∞ o teto seria 1/0,10 = 10×.'],
        ['3,6×', '3,6 = 0,90 × 4 aplica o ganho só à parte paralela e esquece a parte serial. Pela lei de Amdahl, S = 1/(0,10 + 0,90/4) ≈ 3,1×.'],
        ['4,0×', 'Ganho linear, igual a N, só ocorreria com f = 1. A fração serial de 10% impede isso.'],
        ['2,5×', 'Não corresponde à fórmula. Com f = 0,90 e N = 4, S = 1/0,325 ≈ 3,1×.'],
        ['10×', '10× é o teto quando N → ∞ (1/(1 − f) = 1/0,10), e não o ganho com 4 processadores.']
      ],
      c: 0
    },
    {
      nv: 3, aula: 'Aula 5 — produtor–consumidor com semáforos; os cinco erros clássicos',
      enun: 'No produtor–consumidor com buffer infinito, usam-se os semáforos <code>s = 1</code> (exclusão mútua sobre o buffer) e <code>n = 0</code> (itens disponíveis). Um aluno escreveu o consumidor com <code>semWait(s)</code> antes de <code>semWait(n)</code>. Com o buffer vazio e o consumidor executando primeiro, o que acontece?',
      alt: [
        ['nada de anormal: o consumidor espera em n e o produtor insere itens normalmente;', 'Se o consumidor esperasse em n sem segurar s, estaria tudo bem. Mas ele faz <code>semWait(s)</code> primeiro e bloqueia em n ainda dono da exclusão mútua, então o produtor não consegue inserir.'],
        ['há perda de itens inseridos no buffer, mas sem bloqueio permanente;', 'Semáforos não fazem itens se perderem. O problema aqui é bloqueio permanente.'],
        ['há starvation do produtor, que acaba sendo atendido mais tarde;', 'Starvation supõe que o produtor poderia ser atendido e é apenas preterido. Aqui ninguém pode liberar s, então o produtor nunca será atendido.'],
        ['há livelock: os dois processos seguem tentando entrar, sem progresso;', 'No livelock os processos continuam mudando de estado sem progredir. Aqui os dois estão bloqueados, parados: é deadlock.'],
        ['há deadlock: o consumidor bloqueia em semWait(n) mantendo s em sua posse, e o produtor bloqueia em semWait(s) — nenhum dos dois progride.', 'O consumidor entra na exclusão mútua (s: 1 → 0) e só então descobre que não há item (n: 0 → −1, bloqueia) sem devolver s. O produtor faz <code>semWait(s)</code> (s: 0 → −1) e bloqueia. É o erro clássico de inverter dois <code>semWait</code>, e é intermitente: só aparece com o buffer vazio.']
      ],
      c: 4
    },
    {
      nv: 3, aula: 'Aula 3 — o zumbi; por que o kill -9 não resolve',
      enun: 'Sobre um processo zumbi, é correto afirmar que:',
      alt: [
        ['é um processo travado em laço infinito, consumindo CPU indevidamente;', 'O zumbi já terminou: não executa nada e não consome CPU. Um processo em laço infinito apareceria como R.'],
        ['desaparece com kill -9, que força a liberação do seu PCB;', 'Não se mata o que já está morto: o <code>kill -9</code> não tem efeito sobre um zumbi. Quem libera o PCB é o <code>wait()</code> do pai.'],
        ['é um processo cujo pai morreu e que, por isso, não pode mais ser recolhido;', 'Se o pai morre, o filho é adotado pelo PID 1 (init/systemd), que faz o <code>wait()</code> e o recolhe. Zumbi é o filho que terminou enquanto o pai, ainda vivo, não chamou <code>wait()</code>.'],
        ['já terminou e não executa nada: mantém apenas o PID e o PCB (com código de saída e estatísticas) até o pai chamar wait(); o kill -9 não tem efeito, e encerrar o pai faz o PID 1 recolhê-lo imediatamente;', 'A solução está sempre no pai: fazer o <code>wait()</code> ou encerrá-lo, para que o systemd adote e recolha o órfão. Memória e arquivos já foram liberados; o risco real do acúmulo de zumbis é esgotar os PIDs.'],
        ['é um processo suspenso pelo usuário com Ctrl+Z, que volta com kill -CONT.', 'Isso descreve o estado T (parado), que volta com SIGCONT. O zumbi já terminou e não volta.']
      ],
      c: 3
    },
    {
      nv: 4, aula: 'Aula 5 — semáforos: definição e rastreio',
      enun: 'Um semáforo forte <code>s</code> é inicializado com 2. Os processos A, B, C, D e E executam <code>semWait(s)</code> nessa ordem; em seguida, A e B deixam a seção crítica, cada um executando <code>semSignal(s)</code>. Ao final dessa sequência:',
      alt: [
        ['s = 0, fila vazia, nenhum processo bloqueado;', 'Os dois <code>semSignal</code> desfazem só duas das três esperas. Sobra um processo bloqueado, então s continua negativo.'],
        ['s = −1, apenas E na fila, com C e D dentro da seção crítica;', 'Rastreio: s=2; A entra (1); B entra (0); C bloqueia (−1, [C]); D (−2, [C,D]); E (−3, [C,D,E]). O signal de A faz s=−2 e acorda C (FIFO, semáforo forte); o de B faz s=−1 e acorda D. Fim: s=−1, |s| = 1 bloqueado (E), e C e D na seção crítica.'],
        ['s = −3, com C, D e E na fila e nenhum processo dentro da seção crítica;', 'Esse é o estado antes dos dois <code>semSignal</code>. Cada signal incrementa s e libera um processo da fila.'],
        ['s = 2, fila vazia, com A e B dentro da seção crítica;', 'A e B já saíram da seção crítica, e s = 2 ignoraria os três <code>semWait</code> que bloquearam.'],
        ['s = −1, apenas C na fila, com D e E dentro da seção crítica.', 'O valor de s está certo, mas a ordem da fila não. Num semáforo forte a fila é FIFO: C, o primeiro a bloquear, é o primeiro a ser acordado.']
      ],
      c: 1
    },
    {
      nv: 4, aula: 'Aula 4 — quando mais núcleos pioram; Aula 1 — coerência de cache',
      enun: 'Considere o trecho abaixo, executado por 8 threads (uma por valor de <code>id</code>), em uma máquina de 8 núcleos. O resultado final é sempre correto, mas a versão com 8 threads pode ser mais lenta que a sequencial. A explicação e a correção são:',
      cod: 'long soma[8];                 /* 8 x 8 B = 64 B = UMA linha de cache */\nvoid *trabalha(void *arg) {\n    int id = *(int *)arg;\n    for (long i = 0; i < 100000000; i++)\n        soma[id] += i;        /* cada thread escreve somente na sua posicao */\n    return NULL;\n}',
      alt: [
        ['condição de corrida sobre soma[]; corrige-se protegendo o laço com um mutex;', 'Não há corrida: cada thread escreve apenas em <code>soma[id]</code>, um endereço só seu, e o resultado é correto. Um mutex ainda serializaria o laço e pioraria o desempenho.'],
        ['deadlock entre as threads; corrige-se ordenando globalmente a aquisição das travas;', 'O código não usa travas, então não há deadlock possível. E o programa termina.'],
        ['falso compartilhamento: os 8 contadores caem na mesma linha de cache e cada escrita a invalida nos demais núcleos, fazendo a linha “pingar” entre eles; corrige-se separando os contadores com preenchimento (padding), uma linha de cache para cada;', 'As 8 posições ocupam uma única linha de cache, e o protocolo de coerência a invalida a cada escrita. A correção cabe numa linha: <code>struct { long v; char pad[56]; } soma[8];</code>, dando 64 B a cada contador.'],
        ['limite imposto pela lei de Amdahl: a fração serial do programa impede qualquer ganho;', 'O laço é inteiramente paralelo (f ≈ 1), então Amdahl preveria ganho perto de 8×. O efeito é de hardware (coerência de cache) e não aparece na lógica do programa.'],
        ['starvation das threads de menor prioridade; corrige-se com herança de prioridade.', 'Não há prioridades diferentes nem threads impedidas de executar. Todas progridem; ficam lentas porque disputam a mesma linha de cache.']
      ],
      c: 2
    }
  ]
});
