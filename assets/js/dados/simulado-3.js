/* Simulado 3 — Sistemas Operacionais — UNESP 2026/2 (Aulas 1–5). Formato: ver simulado-1.js */
window.SIMULADOS = window.SIMULADOS || [];
window.SIMULADOS.push({
  id: 's3',
  titulo: 'Simulado 3',
  curto: 'S3',
  descricao: 'Aulas 1–5: hardware, visão geral de SO, processos, threads, concorrência.',
  questoes: [
    {
      nv: 1, aula: 'Aula 1 — execução de instruções',
      enun: 'A sequência correta do ciclo de busca–execução é:',
      alt: [
        ['o processador executa a instrução e só depois a busca na memória, usando o IR;', 'A instrução precisa ser buscada antes de ser executada, e o IR só a recebe durante a busca.'],
        ['o processador copia o conteúdo do AC para o PC e desvia para a próxima instrução;', 'O AC guarda dados. O PC é incrementado, ou alterado por um desvio, e não carregado com o conteúdo do AC.'],
        ['o processador lê a instrução apontada pelo MBR, coloca-a no MAR e a executa;', 'Quem aponta a instrução é o PC. MAR (endereço) e MBR (dado) são os registradores da interface com a memória, e os papéis deles estão trocados na alternativa.'],
        ['o processador busca todas as instruções do programa para a cache e só então começa a executá-las;', 'As instruções são buscadas uma a uma, conforme o PC. A cache traz blocos sob demanda, e não o programa inteiro de antemão.'],
        ['o processador lê da memória a instrução apontada pelo PC e a coloca no IR; o PC é incrementado; em seguida os bits do IR são interpretados e a ação é realizada.', 'Busca, incremento do PC e execução. É esse vaivém com a memória que a cache tenta baratear.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 1 — técnicas de E/S',
      enun: 'Na técnica de E/S programada:',
      alt: [
        ['o processador emite o comando e fica em laço lendo o registrador de estado do módulo de E/S até a operação concluir — o módulo não avisa nada;', 'É espera ocupada pura: com dispositivos lentos a CPU gasta milhões de ciclos perguntando “já acabou?”. Ainda é usada em sistemas muito simples e durante o boot.'],
        ['o módulo de E/S interrompe o processador ao terminar a operação;', 'Isso é E/S por interrupção.'],
        ['o controlador transfere os dados diretamente para a memória e interrompe uma única vez;', 'Isso é DMA.'],
        ['o processador delega a transferência ao módulo de DMA e segue executando;', 'Isso também descreve o DMA.'],
        ['a transferência é feita pelo próprio dispositivo, sem envolver o barramento do sistema.', 'A transferência passa pelo barramento em todas as técnicas. Na E/S programada é a própria CPU que move cada dado.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 1 — multiprocessador simétrico',
      enun: 'Um multiprocessador simétrico (SMP) caracteriza-se por:',
      alt: [
        ['um processador mestre que executa o SO e processadores escravos que executam apenas aplicações;', 'Mestre/escravo é multiprocessamento assimétrico. No SMP todos os processadores são equivalentes, e qualquer um executa o SO.'],
        ['processadores com memórias principais independentes, ligados por rede;', 'Memórias independentes ligadas por rede caracterizam um cluster ou sistema distribuído.'],
        ['vários núcleos em um mesmo chip, obrigatoriamente com cache L3 compartilhada;', 'SMP não exige mesmo chip nem L3 compartilhada. O multicore é um caso particular de SMP.'],
        ['dois ou mais processadores semelhantes compartilhando a mesma memória principal e os mesmos dispositivos de E/S, todos capazes de executar as mesmas funções — inclusive o próprio SO — com tempo de acesso à memória aproximadamente igual;', 'É a definição de SMP: processadores semelhantes, memória e E/S compartilhadas, as mesmas funções em todos (inclusive o SO) e acesso uniforme à memória.'],
        ['um único processador capaz de executar várias threads simultaneamente.', 'Isso é multithreading de hardware (SMT, como o Hyper-Threading), num só processador.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 2 — evolução: processamento serial',
      enun: 'No processamento serial dos anos 1940–50:',
      alt: [
        ['havia um monitor residente que carregava os jobs em sequência;', 'O monitor residente veio depois, com os sistemas em lote, justamente para resolver os problemas do processamento serial.'],
        ['não havia sistema operacional: o programador operava a máquina no console, e os dois problemas crônicos eram o agendamento (reservas em folha de papel) e o tempo de preparação (setup manual);', 'Máquinas caríssimas passavam a maior parte do tempo paradas, esperando por humanos. O monitor residente (lote) foi inventado para eliminar essa ociosidade.'],
        ['os usuários acessavam a máquina por terminais interativos;', 'Terminais interativos são do tempo compartilhado, bem mais tarde.'],
        ['vários jobs ficavam na memória ao mesmo tempo, para aproveitar a CPU durante a E/S;', 'Isso é multiprogramação (lote multiprogramado).'],
        ['o hardware já oferecia proteção de memória e temporizador.', 'Proteção de memória e temporizador foram exigências dos sistemas em lote, que vieram depois.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 2 — sistemas em lote simples',
      enun: 'Nos sistemas em lote simples, o <em>monitor</em>:',
      alt: [
        ['executava em modo usuário, como qualquer outro job;', 'O monitor precisava ser protegido dos jobs, e por isso surgiram o modo privilegiado e a proteção de memória.'],
        ['era carregado do disco a cada novo job;', 'O monitor ficava residente na memória. O que era lido a cada vez era o job.'],
        ['ficava residente na memória, lia um job, carregava-o, passava-lhe o controle e, ao final (normal ou com erro), retomava o controle e carregava o próximo — com o job descrito em uma linguagem de controle (JCL);', 'Para o monitor funcionar, o hardware precisou ganhar proteção de memória, temporizador, instruções privilegiadas e interrupções, os quatro pilares que herdamos.'],
        ['alternava entre vários jobs residentes sempre que um deles pedia E/S;', 'Isso é o lote multiprogramado, a etapa seguinte da evolução.'],
        ['atendia vários usuários interativos simultaneamente.', 'Isso é tempo compartilhado.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 2 — Linux: arquitetura do kernel',
      enun: 'Sobre a arquitetura do kernel do Linux, é correto afirmar que ele é:',
      alt: [
        ['monolítico, porém modular: tudo executa em um único espaço de endereçamento em modo supervisor, mas drivers, sistemas de arquivos e protocolos entram e saem como módulos carregáveis em tempo de execução, com interface de chamadas compatível com POSIX;', 'Os módulos carregáveis são o que se observa com <code>lsmod</code>/<code>modprobe</code>.'],
        ['um microkernel puro, em que drivers e sistemas de arquivos são processos de usuário;', 'O Linux não é microkernel: drivers e sistemas de arquivos rodam em modo supervisor, dentro do kernel.'],
        ['um kernel híbrido em camadas, com HAL e executivo organizado em objetos;', 'Isso descreve o Windows.'],
        ['um kernel monolítico estrito, que precisa ser recompilado para incluir qualquer driver novo;', 'Os módulos carregáveis permitem incluir drivers sem recompilar o kernel.'],
        ['um sistema sem kernel, em que as aplicações acessam o hardware diretamente.', 'O Linux tem kernel, e as aplicações não acessam o hardware diretamente.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 3 — de dois para cinco estados',
      enun: 'Por que o modelo de cinco estados acrescenta os estados Novo e Saída ao modelo de dois estados?',
      alt: [
        ['para separar processos de usuário de processos do sistema;', 'Usuário × sistema é uma distinção de privilégio, não de estado do processo.'],
        ['porque o despachante precisa de um estado próprio no diagrama;', 'O despachante não é um estado: é a rotina que move processos de Pronto para Executando.'],
        ['para representar processos que estão no disco;', 'Processos no disco correspondem aos estados suspensos, do modelo de sete estados.'],
        ['porque todo processo precisa passar por uma fase de compilação antes de executar;', 'Compilar não faz parte da vida do processo: quem vira processo é um programa já compilado.'],
        ['porque é preciso controlar a admissão (o PCB e o PID já existem, mas o processo ainda não disputa a CPU) e preservar os dados do processo após o término (código de saída e estatísticas) até que o pai ou o SO os colete.', 'São duas deficiências do modelo de dois estados; a terceira é misturar prontos e bloqueados numa fila só. O estado Saída é o zumbi do UNIX.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 3 — filas de escalonamento',
      enun: 'Qual é a vantagem de manter uma fila de bloqueados <em>por evento</em> em vez de uma única fila de bloqueados?',
      alt: [
        ['reduz o consumo de memória do kernel, pois há menos PCBs;', 'O número de PCBs é o mesmo. Muda apenas a organização das filas.'],
        ['garante que processos bloqueados nunca sofram starvation;', 'Filas por evento aceleram o despertar, mas não garantem nada sobre starvation.'],
        ['permite que processos bloqueados sejam despachados diretamente para a CPU;', 'Quando o evento ocorre, o processo vai para Pronto, e só o despachante lhe entrega a CPU.'],
        ['quando um evento ocorre (por exemplo, o disco conclui uma operação), o SO move para Pronto apenas os processos daquela fila, sem precisar varrer a fila inteira à procura de quem esperava por ele;', 'É a mesma economia que levou a separar Pronto de Bloqueado, agora do lado dos bloqueados. O refinamento final é desdobrar também a fila de prontos por prioridade.'],
        ['elimina a necessidade de uma fila de prontos.', 'A fila de prontos continua necessária e pode até ser desdobrada por prioridade.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 3 — os estados na prática: Linux',
      enun: 'Sobre os códigos de estado exibidos pelo <code>ps</code> no Linux (coluna STAT):',
      alt: [
        ['R indica apenas o processo que está com a CPU neste instante; os prontos aparecem como S;', 'R engloba tanto o processo na CPU quanto os prontos na fila. S é bloqueio interrompível.'],
        ['R engloba Executando e Pronto; S é bloqueio interrompível (esperando um evento); D é bloqueio não interrompível (E/S de disco); T é parado por pedido do usuário; Z é zumbi;', 'O Linux junta Executando e Pronto em R. A única diferença entre os dois é quem está com a CPU neste instante.'],
        ['D indica um processo em deadlock;', 'D é sono não interrompível, em geral esperando E/S de disco, e não deadlock.'],
        ['Z indica um processo suspenso por swapping;', 'Z é zumbi: um processo que terminou e espera o <code>wait()</code> do pai.'],
        ['T indica um processo terminado, cujo PCB já foi liberado.', 'T é processo parado (Ctrl+Z ou SIGSTOP), que volta com SIGCONT. Processo terminado aguardando coleta aparece como Z; com o PCB já liberado, nem aparece mais.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 4 — as quatro combinações',
      enun: 'Sobre as quatro combinações possíveis de processos e threads:',
      alt: [
        ['todo sistema moderno adota um processo com uma única thread;', 'O padrão atual é vários processos com várias threads cada.'],
        ['a máquina virtual Java é o exemplo clássico de vários processos com uma thread cada;', 'A JVM é o exemplo de um processo com várias threads. Vários processos com uma thread cada é o UNIX tradicional.'],
        ['MS-DOS é o caso de um processo com uma thread; a JVM, de um processo com várias threads; o UNIX tradicional, de vários processos com uma thread cada; e Windows, Linux, Solaris e macOS, de vários processos com várias threads — o padrão atual;', 'São as quatro combinações, cada uma com seu exemplo clássico.'],
        ['um processo não pode ter mais de uma thread sem suporte de hardware específico;', 'Várias threads por processo não exigem hardware específico. ULTs funcionam até em uniprocessador sem suporte do SO.'],
        ['em todos os casos, o número de threads é igual ao número de núcleos do processador.', 'Um processo pode ter muito mais (ou muito menos) threads que núcleos.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 5 — como os processos interagem',
      enun: 'Sobre as três formas de interação entre processos (competição, cooperação por compartilhamento e cooperação por comunicação):',
      alt: [
        ['nas três formas, a exclusão mútua é um requisito;', 'Na cooperação por comunicação nada é compartilhado no ato de passar a mensagem, e a exclusão mútua deixa de ser requisito.'],
        ['na competição os processos se conhecem pelo nome e trocam mensagens;', 'Na competição os processos não sabem uns dos outros: apenas disputam recursos. Conhecer-se pelo nome caracteriza a cooperação por comunicação.'],
        ['a coerência de dados é um problema exclusivo da competição;', 'Coerência de dados é o problema típico da cooperação por compartilhamento.'],
        ['na cooperação por comunicação nada é compartilhado no ato de passar a mensagem, e por isso a exclusão mútua deixa de ser requisito — mas deadlock e starvation continuam possíveis;', 'O que separa as três formas é quanto um processo sabe da existência dos outros. Sem nada compartilhado, a exclusão mútua sai da lista de problemas de controle.'],
        ['deadlock só pode ocorrer na cooperação por compartilhamento.', 'Deadlock pode ocorrer nas três formas, inclusive na comunicação (dois processos esperando mensagem um do outro).']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 5 — spinlocks; como os SOs modernos fazem',
      enun: 'A “regra de ouro” sobre girar ou bloquear, vista ao comparar spinlocks e semáforos, diz que:',
      alt: [
        ['espera curta: girar; espera potencialmente longa: bloquear — girar só compensa quando a espera média é menor que o custo de uma troca de contexto;', 'É a regra de ouro. Os mutexes adaptativos dos SOs modernos fazem exatamente isso: giram um pouco e, se a trava não sair, bloqueiam.'],
        ['deve-se sempre girar, pois bloquear exige chamadas de sistema;', 'Girar numa espera longa desperdiça CPU. Nesse caso o custo de bloquear se paga.'],
        ['deve-se sempre bloquear, pois girar desperdiça CPU em qualquer cenário;', 'Numa espera muito curta, girar sai mais barato que bloquear e depois trocar de contexto.'],
        ['spinlocks são preferíveis em uniprocessadores, onde não há concorrência real;', 'Em uniprocessador girar é quase sempre errado: quem gira impede o dono da trava de executar e liberá-la.'],
        ['a escolha entre girar e bloquear é feita pelo compilador, não pelo programador.', 'A escolha é decisão de projeto (do programador ou da implementação da trava), e não do compilador.']
      ],
      c: 0
    },
    {
      nv: 2, aula: 'Aula 1 — execução passo a passo',
      enun: 'Na máquina hipotética da Aula 1 (instrução de 16 bits; opcode 1 = carregar AC da memória, 5 = somar à AC um valor da memória, 2 = armazenar AC na memória), executa-se o programa abaixo a partir do endereço 300, com Mem[940] = 0003 e Mem[941] = 0002. Ao final da execução, o conteúdo de Mem[941] e o número total de acessos à memória são, respectivamente:',
      cod: '300:  1940        301:  5941        302:  2941',
      alt: [
        ['0003 e 3', 'Mem[941] termina com 0005 (3 + 2). E são 6 acessos, não 3: além das três buscas há duas leituras de dados e uma escrita.'],
        ['0002 e 6', '0002 é o valor inicial de Mem[941]. A terceira instrução grava nele o AC = 0005.'],
        ['0005 e 3', 'O valor está certo, mas 3 conta só as buscas. Faltam 2 leituras de dados e 1 escrita.'],
        ['0003 e 6', '0003 é o conteúdo de Mem[940], que não muda. Mem[941] termina com 0005.'],
        ['0005 e 6', 'O AC recebe 0003, soma 0002 (AC = 0005) e grava o resultado em 941. São 6 acessos: 3 buscas de instrução, 2 leituras de dados e 1 escrita.']
      ],
      c: 4
    },
    {
      nv: 2, aula: 'Aula 2 — lote multiprogramado × tempo compartilhado',
      enun: 'Comparando lote multiprogramado e tempo compartilhado:',
      alt: [
        ['ambos têm como objetivo principal minimizar o tempo de resposta;', 'Minimizar o tempo de resposta é objetivo do tempo compartilhado. O lote multiprogramado quer maximizar o uso da CPU.'],
        ['o lote multiprogramado busca maximizar o uso da CPU e é medido por vazão (jobs/hora), com as ordens vindas de JCL submetida junto com o job; o tempo compartilhado busca minimizar o tempo de resposta e é medido em segundos, com as ordens digitadas por um usuário presente no terminal;', 'Os dois objetivos conflitam (otimizar a resposta custa vazão, e vice-versa), e esse conflito estrutura as políticas de escalonamento.'],
        ['o tempo compartilhado dispensa multiprogramação;', 'O tempo compartilhado é a multiprogramação aplicada a usuários interativos; depende dela.'],
        ['o lote multiprogramado exige usuários interativos;', 'No lote não há usuário interativo: as ordens vêm da JCL.'],
        ['os dois objetivos são equivalentes, de modo que otimizar um otimiza o outro.', 'Os objetivos conflitam: otimizar a resposta custa vazão, e vice-versa.']
      ],
      c: 1
    },
    {
      nv: 2, aula: 'Aula 3 — o que esse traço nos ensina',
      enun: 'No traço do processador do exemplo da Aula 3 (três processos e quantum de 6 instruções), o despachante consumiu 24 dos 52 ciclos, cerca de 46%. A interpretação correta desse número é:',
      alt: [
        ['a multiprogramação é inviável, pois quase metade da CPU é desperdiçada;', 'Os 46% vêm do quantum minúsculo do exemplo. Com quanta realistas, o custo cai para cerca de 1% ou menos.'],
        ['o despachante deveria ser implementado como um processo comum, para ser escalonado com menos frequência;', 'O despachante é código do kernel executado entre processos. Não faz sentido escaloná-lo como um processo.'],
        ['é um artefato do exemplo, cujo quantum é de apenas 6 instruções: na prática o quantum vale milhões de instruções (dezenas de ms) e o custo do despachante fica em torno de 1% ou menos — mas a conta é exatamente a que se faz ao escolher o quantum;', 'O exemplo mostra que entre dois processos sempre aparece o despachante, e que o custo fixo dele é o que impede fatias de tempo curtas demais.'],
        ['o número indica que os processos do exemplo são intensivos em E/S;', 'O traço não trata de E/S. O número mede o custo fixo do despacho dividido por fatias curtíssimas.'],
        ['o número mede o custo das interrupções de E/S, não o do despachante.', 'O enunciado diz explicitamente que os 24 ciclos foram consumidos pelo despachante.']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 4 — PCB e TCB',
      enun: 'Com a separação entre PCB e TCB em um sistema multithread:',
      alt: [
        ['o PCB deixa de existir, substituído por um TCB por thread;', 'O PCB continua existindo para os recursos do processo. Cada thread ganha um TCB a mais.'],
        ['o TCB guarda a tabela de páginas, e o PCB, os registradores salvos;', 'Está invertida: a tabela de páginas fica no PCB (o espaço de endereçamento é do processo) e os registradores salvos vão para o TCB.'],
        ['cada thread passa a ter sua própria tabela de arquivos abertos;', 'Os arquivos abertos continuam no PCB, compartilhados por todas as threads.'],
        ['migram para o TCB o TID, os registradores salvos (PC, ponteiro de pilha, uso geral), o estado, a prioridade e os ponteiros para as pilhas; permanecem no PCB o espaço de endereçamento (tabelas de página), os arquivos abertos, as credenciais e a contabilização;', 'Por isso trocar entre threads do mesmo processo é barato: o PCB fica intacto, a tabela de páginas não muda, não há recarga da MMU nem flush da TLB.'],
        ['o PCB passa a conter um campo PC para cada thread do processo.', 'O PC saiu do PCB e foi para o TCB de cada thread. “Qual é o PC do processo?” deixou de ser uma pergunta válida.']
      ],
      c: 3
    },
    {
      nv: 3, aula: 'Aula 5 — monitores; mutex + condvar na prática',
      enun: 'Em um monitor, o que <code>cwait(c)</code> faz com a exclusão mútua do monitor e por que, nas implementações reais, o teste da condição é escrito com <code>while</code> e não com <code>if</code>?',
      alt: [
        ['cwait bloqueia o fluxo na condição c e libera o monitor, permitindo que outro fluxo entre; como nas implementações signal-and-continue quem sinaliza continua dentro do monitor, a condição pode ter mudado quando o fluxo acordado reassume — por isso ela precisa ser retestada em laço;', 'Se <code>cwait</code> não liberasse o monitor, ninguém entraria para tornar a condição verdadeira: seria deadlock. Em pthreads, <code>pthread_cond_wait</code> solta o mutex enquanto dorme e o retoma ao acordar; daí o <code>while (cont == 0)</code>.'],
        ['cwait mantém a trava do monitor enquanto o fluxo dorme; o while é apenas uma questão de estilo;', 'Se a trava ficasse presa, ninguém entraria para mudar a condição: deadlock. E o <code>while</code> é necessário para a correção, não questão de estilo.'],
        ['cwait destrói a variável de condição, e o while serve para recriá-la;', 'A variável de condição continua existindo. <code>cwait</code> apenas coloca o fluxo na fila dela.'],
        ['cwait converte o monitor em um semáforo binário; o while evita a espera ocupada;', 'O monitor não vira semáforo. O <code>while</code> não evita espera ocupada (o fluxo dorme): serve para retestar a condição ao acordar.'],
        ['cwait não interfere na exclusão mútua, pois monitores não usam exclusão mútua.', 'Monitores garantem exclusão mútua por construção: há no máximo um fluxo ativo dentro do monitor de cada vez.']
      ],
      c: 0
    },
    {
      nv: 3, aula: 'Aula 4 — Amdahl na prática',
      enun: 'Um processamento de 10.000 imagens leva 200 s em um núcleo, dos quais 20 s são inerentemente seriais (f = 0,90). Passando de 8 para 64 núcleos, o ganho sobe de cerca de 4,7× para cerca de 8,8×. A leitura correta desse resultado é:',
      alt: [
        ['o resultado contraria a lei de Amdahl, que previa ganho linear;', 'Amdahl prevê ganho sublinear, com teto 1/(1 − f) = 10×. Os números confirmam a lei.'],
        ['multiplicar o hardware por 8 comprou apenas cerca de 1,9× porque a fração serial de 10% impõe um teto de 10×; o ataque certo é reduzir a parte serial — levar f a 0,98 elevaria o teto para cerca de 46× sem comprar nada;', 'Com N → ∞, S → 1/(1 − f) = 10×. Comprar núcleos tem retorno decrescente, enquanto cada ponto tirado da fração serial desloca o teto inteiro. <br><strong>Atenção ao número:</strong> com f = 0,98 o teto exato é 1/0,02 = 50×, e com 64 núcleos o ganho seria 1/(0,02 + 0,98/64) ≈ 28×. O “cerca de 46×” do enunciado e do gabarito não sai da fórmula, mas a alternativa continua sendo a correta, porque o raciocínio dela está certo.'],
        ['o ganho foi limitado pelo falso compartilhamento entre os núcleos;', 'A fração serial já explica os números: 1/(0,1 + 0,9/8) ≈ 4,7 e 1/(0,1 + 0,9/64) ≈ 8,8. Não é preciso supor outro efeito.'],
        ['o resultado mostra que a aplicação não é paralelizável;', '90% do trabalho é paralelizável, e o ganho chegou a quase 9×. A aplicação é paralelizável, só que com teto.'],
        ['com 64 núcleos o ganho deveria ser de 64×, e a diferença se explica apenas pelo custo de criar threads.', 'Ganho de 64× só existiria com f = 1. A diferença vem da fração serial, e não do custo de criar threads.']
      ],
      c: 1
    },
    {
      nv: 4, aula: 'Aula 5 — cooperação por compartilhamento; coerência de dados',
      enun: 'Uma regra de negócio exige que as variáveis compartilhadas <code>a</code> e <code>b</code> sejam sempre iguais; inicialmente a = b = 1. Dois processos executam, cada um protegendo <em>individualmente</em> cada atribuição com exclusão mútua. A execução ocorre na ordem <code>a = a + 1</code> (P1), <code>b = 2 * b</code> (P2), <code>b = b + 1</code> (P1), <code>a = 2 * a</code> (P2). O resultado e a conclusão corretos são:',
      cod: 'P1:   a = a + 1;    b = b + 1;\nP2:   b = 2 * b;    a = 2 * a;',
      alt: [
        ['a = 4 e b = 4: a regra foi preservada, pois cada variável foi protegida;', 'O rastreio dá b = 3, não 4. Proteger cada variável separadamente não protege a relação entre elas.'],
        ['a = 2 e b = 2: a regra foi preservada;', '(2, 2) é só um estado intermediário. Depois de <code>b = 2*b</code> ainda vêm <code>b = b+1</code> e <code>a = 2*a</code>.'],
        ['a = 4 e b = 3: a regra foi violada, porque a seção crítica deve proteger a relação entre os dados — a sequência inteira de cada processo — e não cada variável isoladamente;', 'Rastreio: (1,1) → a=a+1 → (2,1) → b=2b → (2,2) → b=b+1 → (2,3) → a=2a → (4,3). Não houve corrida em nenhuma variável isolada, e ainda assim a invariante quebrou. O conserto é tratar a sequência inteira de cada processo como seção crítica.'],
        ['a = 3 e b = 4: a regra foi violada por uma condição de corrida sobre a;', 'Os valores estão trocados (a = 4, b = 3), e não houve corrida sobre a: cada atribuição estava protegida.'],
        ['o resultado é imprevisível, pois houve corrida na escrita das duas variáveis.', 'Com a ordem fixada no enunciado o resultado é determinado, e cada escrita foi exclusiva. O problema não é corrida, e sim a invariante entre a e b.']
      ],
      c: 2
    },
    {
      nv: 4, aula: 'Aula 3 — estudo de caso: UNIX SVR4',
      enun: 'No modelo de estados do UNIX SVR4, o estado Executando é desdobrado em <em>User running</em> e <em>Kernel running</em>. Sobre esse modelo, é correto afirmar que:',
      alt: [
        ['um processo em Kernel running pode ser preemptado a qualquer instante, o que o torna adequado a aplicações de tempo real;', 'No SVR4 o processo em Kernel running não é preemptado, e por isso o modelo é ruim para tempo real.'],
        ['o estado Zombie corresponde ao estado Bloqueado do modelo de cinco estados;', 'Zombie corresponde a Saída. O equivalente de Bloqueado é Asleep (na memória ou swapped).'],
        ['o estado Preempted corresponde ao estado Novo;', 'Preempted equivale na prática a Pronto na memória. O equivalente de Novo é Created.'],
        ['processos criados por fork() vão diretamente para User running;', 'O <code>fork()</code> cria o processo em Created, e de lá ele vai para Ready to run in memory (ou swapped, se faltar memória).'],
        ['a preempção só ocorre na fronteira kernel→usuário: enquanto executa em modo kernel o processo não é preemptado — solução simples, mas ruim para tempo real; o processo preemptado ao sair do kernel vai para Preempted, que na prática é o mesmo que “pronto na memória”.', 'A preempção só acontece na saída do kernel. Isso simplifica a sincronização interna, mas atrasa a resposta, o que é ruim para tempo real.']
      ],
      c: 4
    }
  ]
});
