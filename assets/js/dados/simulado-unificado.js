/* Simulado unificado — síntese dos Simulados 1 a 5.
 * Cada questão funde as questões parecidas dos cinco simulados (campo "fontes")
 * em uma só, mantendo a estrutura da prova: 12 fáceis, 4 intermediárias,
 * 2 avançadas e 2 super avançadas. Formato: ver simulado-1.js.
 */
window.SIMULADOS = window.SIMULADOS || [];
window.SIMULADOS.push({
  id: 'unificado',
  titulo: 'Simulado unificado',
  curto: 'Unificado',
  descricao: 'Uma prova possível: cada questão junta as questões parecidas dos Simulados 1 a 5.',
  questoes: [
    {
      nv: 1, aula: 'Aula 1 — registradores e ciclo de instrução',
      fontes: ['S1 Q1', 'S2 Q1', 'S3 Q1', 'S5 Q1'],
      enun: 'Sobre o ciclo de busca–execução e os registradores envolvidos, é correto afirmar que:',
      alt: [
        ['o MAR guarda o endereço da próxima instrução entre um ciclo e outro, e a PSW guarda a instrução que está em execução;', 'Quem guarda o endereço da próxima instrução é o PC. O MAR guarda o endereço do próximo acesso à memória, a instrução em execução fica no IR e a PSW guarda o estado (códigos de condição, bit de interrupções e modo).'],
        ['o processador lê da memória a instrução apontada pelo PC e a coloca no IR; o PC é incrementado; os bits do IR são interpretados e a ação — transferência com a memória ou com a E/S, processamento de dados ou controle — é realizada;', 'Busca (PC → IR), incremento do PC e execução, e a ação cai em uma das quatro categorias: processador ↔ memória, processador ↔ E/S, processamento de dados e controle (escrever no PC). Uma instrução pode combinar categorias.'],
        ['o processador primeiro executa a instrução contida no IR e só depois a busca na memória, usando o MBR como apontador;', 'A instrução precisa ser buscada antes de executar. E quem aponta a instrução é o PC; o MBR guarda dados lidos ou a escrever.'],
        ['a PSW reúne o endereço da próxima instrução e a tabela de páginas do processo, e é atualizada a cada busca;', 'O endereço da próxima instrução está no PC, e a tabela de páginas é estrutura de memória do processo. A PSW guarda códigos de condição, o bit de habilitação de interrupções e o modo (usuário/supervisor).'],
        ['busca, decodificação, execução e armazenamento são as quatro categorias de ação que uma instrução de máquina pode realizar;', 'Essas são fases do ciclo de instrução. As categorias de ação são: processador ↔ memória, processador ↔ E/S, processamento de dados e controle.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 1 — ciclo com interrupções; classes e prioridades',
      fontes: ['S1 Q2', 'S2 Q2', 'S4 Q13'],
      enun: 'Sobre interrupções, é correto afirmar que:',
      alt: [
        ['o processador abandona a instrução em curso assim que o sinal chega, e o hardware salva todos os registradores antes de desviar para o tratador;', 'As duas partes estão erradas. A instrução corrente sempre termina (a verificação é feita ao final de cada instrução), e o hardware salva só PSW e PC; o resto fica a cargo do tratador.'],
        ['a interrupção de temporizador é síncrona, pois ocorre a intervalos regulares de tempo;', 'Regularidade no tempo não é sincronia. Síncrona é a interrupção que ocorre sempre no mesmo ponto do programa (exceções). O temporizador depende do relógio, não do programa: é assíncrono.'],
        ['o tratador executa em modo usuário e, se uma interrupção chega com as interrupções desabilitadas, ela é descartada;', 'O tratador executa em modo supervisor, e uma interrupção que chega com as interrupções desabilitadas fica pendente; não é descartada.'],
        ['a instrução corrente sempre termina antes do atendimento, pois a verificação ocorre ao final de cada instrução; exceções de programa (divisão por zero, instrução ilegal) são síncronas, enquanto temporizador, E/S e falhas de hardware são assíncronas;', 'Junta as duas ideias centrais: o estágio de interrupção fica depois do de execução (o estado se mantém consistente), e só as exceções, geradas pela própria execução, são síncronas.'],
        ['com níveis de prioridade, uma interrupção de prioridade menor que chega durante um tratador o interrompe imediatamente (tratamento aninhado);', 'Só uma interrupção de prioridade maior preempta o tratador em curso. A de prioridade menor fica pendente até o tratador atual terminar (no exemplo impressora < disco < rede, os tratadores terminam na ordem rede, disco, impressora).']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 1 — técnicas de E/S; módulos de E/S',
      fontes: ['S1 Q3', 'S3 Q2', 'S4 Q1', 'S5 Q2'],
      enun: 'Sobre as três técnicas de E/S, é correto afirmar que:',
      alt: [
        ['na E/S programada a CPU fica em laço lendo o registrador de estado do módulo; na E/S por interrupção ela segue executando, mas participa de cada palavra transferida; no DMA o controlador transfere o bloco direto para a memória e interrompe uma única vez, no final;', 'Esse é o resumo das três técnicas. A E/S programada é espera ocupada pura. A por interrupção libera a CPU, mas paga uma interrupção (com salvamento de contexto) por palavra. O DMA resolve isso para dispositivos rápidos.'],
        ['na E/S programada o módulo avisa a CPU por interrupção ao final da operação; na E/S por interrupção é a CPU que consulta o dispositivo em laço;', 'Está invertida. Na programada a CPU consulta o estado em laço e o módulo não avisa nada; na por interrupção o módulo interrompe a CPU.'],
        ['a E/S por interrupção é gratuita para a CPU, pois não exige salvar nem restaurar contexto, e por isso é ideal para discos e rede;', 'Cada interrupção custa salvar e restaurar contexto, e isso por palavra transferida. Por isso ela serve para dispositivos de baixa vazão e é insuficiente para discos e rede.'],
        ['no DMA a CPU ainda copia cada palavra, apenas sem gerar interrupções, e por isso ele só compensa em dispositivos lentos;', 'No DMA quem copia é o controlador, direto para a memória (roubando ciclos do barramento), e a CPU só é interrompida no final. Ele existe justamente para dispositivos rápidos.'],
        ['as três técnicas dispensam módulos de E/S: o processador fala diretamente com o dispositivo, sem registradores intermediários;', 'Em todas as técnicas há o módulo de E/S, ponte entre barramento e dispositivo, com registradores de dados e de estado. É ele que gera as interrupções de E/S.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 1 — hierarquia de memória e projeto de cache',
      fontes: ['S2 Q3', 'S4 Q2', 'S2 Q13'],
      enun: 'Sobre a hierarquia de memória e a cache, é correto afirmar que:',
      alt: [
        ['descendo a pirâmide (dos registradores ao disco), aumentam o custo por bit e a capacidade, e diminui o tempo de acesso;', 'Descendo a pirâmide, o custo por bit diminui e o tempo de acesso aumenta. Só a capacidade de fato cresce.'],
        ['em uma falta de leitura apenas a palavra pedida é trazida da memória principal, e a cache é esvaziada por completo se estiver cheia;', 'Traz-se o bloco inteiro (localidade espacial), e se a cache estiver cheia só um bloco sai, escolhido pela política de substituição (em geral LRU).'],
        ['com write-back, cada escrita é propagada imediatamente à memória principal, o que elimina qualquer cuidado com DMA e com as caches dos outros processadores;', 'Propagar cada escrita na hora é o write-through. O write-back só atualiza a memória quando o bloco sai, e por isso exige mais cuidado com DMA e coerência.'],
        ['a política de escrita determina a taxa de acerto: uma cache write-back sempre acerta mais que uma write-through;', 'A política de escrita muda o tráfego e quando a memória é atualizada, e não a taxa de acerto das leituras.'],
        ['descendo a pirâmide, cai o custo por bit, sobem a capacidade e o tempo de acesso e cai a frequência de acesso; numa falta de leitura traz-se o bloco inteiro (localidade espacial), e com write-back a memória principal pode ficar temporariamente desatualizada.', 'A queda na frequência de acesso é o que faz a hierarquia funcionar (localidade de referência). Trazer blocos explora a localidade espacial, e a janela de memória desatualizada do write-back é o preço dele.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 1 — multicore, SMP e coerência de cache',
      fontes: ['S3 Q3', 'S4 Q3', 'S5 Q3'],
      enun: 'Sobre multicore e multiprocessadores simétricos (SMP), é correto afirmar que:',
      alt: [
        ['a indústria adotou o multicore porque programas sequenciais passaram a rodar mais rápido com mais núcleos, e num SMP um processador mestre executa o SO enquanto os outros só executam aplicações;', 'Um programa sequencial não acelera com mais núcleos (“o almoço grátis acabou”). E mestre/escravo é multiprocessamento assimétrico; no SMP qualquer processador executa o SO.'],
        ['num SMP cada processador tem sua própria memória principal, ligada aos demais por rede, o que elimina a necessidade de coerência de cache;', 'Memórias separadas ligadas por rede caracterizam um cluster. No SMP a memória é compartilhada, e as caches privadas é que criam o problema de coerência.'],
        ['o multicore veio porque elevar a frequência esbarrou em potência e calor (P ∝ f·V²); num SMP os processadores compartilham memória e E/S, qualquer um executa o SO, e as caches privadas exigem coerência — resolvida em hardware, mas com custo;', 'Barreira de potência como motivo, SMP como processadores equivalentes que compartilham memória e E/S, e a coerência das caches privadas como custo de hardware que o SO precisa conhecer.'],
        ['coerência de cache é o problema de o tempo de acesso à memória ser diferente para cada processador, e é resolvida pelo programador com travas;', 'Tempo de acesso desigual é NUMA, outro assunto. Coerência é manter consistentes as cópias de um bloco em caches diferentes, e é feita pelo hardware.'],
        ['SMP e SMT são a mesma coisa: um único processador que executa várias threads ao mesmo tempo;', 'SMT (como o Hyper-Threading) é um processador executando várias threads. SMP são dois ou mais processadores compartilhando memória e E/S.']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 2 — o SO em execução; modo dual; chamadas de sistema; temporizador',
      fontes: ['S1 Q4', 'S1 Q5', 'S5 Q4', 'S2 Q1'],
      enun: 'Sobre como o sistema operacional mantém o controle da máquina, é correto afirmar que:',
      alt: [
        ['o SO executa continuamente em um núcleo reservado a ele, e por isso não depende de temporizador nem de interrupções;', 'Não há núcleo reservado ao SO num sistema de uso geral. O SO entrega a CPU aos programas e a retoma justamente por interrupções, exceções e chamadas de sistema, com o temporizador como garantia.'],
        ['o kernel fica residente, mas só executa quando invocado (interrupção, exceção ou chamada de sistema); a chamada de sistema usa um trap que muda para modo supervisor e desvia para um ponto fixo do kernel; e o temporizador garante que o kernel retome a CPU mesmo de um programa em laço infinito;', 'Os três mecanismos se completam: o kernel é invocado (não “roda sempre”), o trap protege a entrada (o programa não escolhe o destino) e o temporizador impede que um job monopolize a máquina.'],
        ['a chamada de sistema é um desvio comum para a rotina desejada do kernel, e o programa de usuário passa a ter privilégios de kernel até ela retornar;', 'Um desvio comum deixaria o programa pular para qualquer ponto do kernel, e o programa de usuário nunca ganha privilégios. Quem executa em modo supervisor é o código do kernel, a partir de um ponto fixo.'],
        ['o temporizador serve apenas para tarifar o tempo de CPU de cada job; quem impede um laço infinito de monopolizar a máquina é a proteção de memória;', 'A proteção de memória impede o job de escrever na área do kernel, mas não de ficar com a CPU. Quem devolve a CPU ao kernel é a interrupção do temporizador.'],
        ['o kernel verifica, instrução por instrução, se o programa de usuário tenta executar algo privilegiado, porque o hardware não guarda o modo de execução;', 'O modo de execução fica na PSW, e é o hardware que recusa instruções privilegiadas em modo usuário. Se o kernel verificasse instrução por instrução, tudo ficaria lentíssimo.']
      ],
      c: 1
    },
    {
      nv: 1, aula: 'Aula 2 — objetivos do SO e evolução histórica',
      fontes: ['S2 Q4', 'S2 Q5', 'S3 Q4', 'S3 Q5', 'S3 Q14', 'S4 Q4', 'S4 Q5'],
      enun: 'Sobre os objetivos do sistema operacional e sua evolução histórica, é correto afirmar que:',
      alt: [
        ['os objetivos permanentes do SO são multiprogramação, memória virtual e sistema de arquivos, que surgiram juntos já no processamento serial;', 'São técnicas e recursos, e não objetivos. E no processamento serial nem havia SO: o programador operava a máquina pelo console.'],
        ['o monitor residente dos sistemas em lote simples alternava entre vários jobs na memória sempre que um deles pedia E/S;', 'O monitor do lote simples executava um job de cada vez. Alternar entre jobs residentes é a multiprogramação, a etapa seguinte.'],
        ['lote multiprogramado e tempo compartilhado têm o mesmo objetivo, minimizar o tempo de resposta, e por isso otimizar um otimiza o outro;', 'O lote multiprogramado quer maximizar o uso da CPU (vazão, jobs/hora) e o tempo compartilhado quer minimizar o tempo de resposta. Os objetivos conflitam.'],
        ['os objetivos permanentes são conveniência, eficiência e capacidade de evoluir; o lote simples criou o monitor residente para eliminar o setup manual do processamento serial; a multiprogramação mantém vários jobs na memória para ocupar a CPU durante a E/S (vazão), e o tempo compartilhado a aplica a usuários interativos (tempo de resposta);', 'Junta a tríade de objetivos e a linha evolutiva: serial (sem SO, setup manual) → lote simples (monitor residente, JCL) → lote multiprogramado (vazão) → tempo compartilhado (resposta).'],
        ['no processamento serial já havia monitor residente e terminais interativos; a multiprogramação veio depois para dispensar a proteção de memória;', 'No processamento serial não havia nem monitor nem terminais. E a multiprogramação aumentou a necessidade de proteção de memória, que foi exigida desde o lote simples.']
      ],
      c: 3
    },
    {
      nv: 1, aula: 'Aula 2 — arquiteturas de kernel; Windows, Linux e Android',
      fontes: ['S1 Q6', 'S3 Q6', 'S4 Q6', 'S5 Q6'],
      enun: 'Sobre arquiteturas de kernel e os sistemas reais, é correto afirmar que:',
      alt: [
        ['no microkernel, drivers e sistemas de arquivos rodam como servidores em modo usuário, falando por IPC; o Linux é monolítico porém modular (módulos carregáveis); o Windows tem kernel híbrido em camadas; e o Android roda sobre o kernel Linux, com cada aplicação sendo um usuário Linux diferente;', 'Cada sistema no seu lugar. Os módulos aparecem em <code>lsmod</code>/<code>modprobe</code>, e o Android reaproveita o isolamento por usuário do Linux para isolar apps (no Windows, a unidade é o objeto com sua ACL).'],
        ['no microkernel todo o código do SO executa em modo supervisor num único espaço de endereçamento, e o Linux é um exemplo de microkernel puro;', 'Tudo em modo supervisor num único espaço descreve o kernel monolítico. E o Linux é monolítico, não microkernel.'],
        ['o Linux é monolítico estrito e precisa ser recompilado para cada driver novo, e o Android foi escrito do zero, sem relação com o Linux;', 'Os módulos carregáveis dispensam recompilar o kernel para um driver novo, e o Android é construído sobre o kernel Linux.'],
        ['o Linux tem kernel híbrido com HAL e executivo orientado a objetos, enquanto o Windows é monolítico modular compatível com POSIX;', 'Está trocado: kernel híbrido com HAL e executivo em objetos é o Windows; monolítico modular com interface POSIX é o Linux.'],
        ['no Android cada aplicação roda em modo supervisor para garantir desempenho gráfico, e o isolamento entre apps é feito pelo hardware do celular;', 'Os apps rodam em modo usuário, e quem os isola é o kernel Linux, dando um UID diferente a cada aplicação.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 3 — processo, imagem, PCB e troca de processo',
      fontes: ['S1 Q7', 'S2 Q6', 'S2 Q8', 'S4 Q7'],
      enun: 'Sobre processos e o PCB, é correto afirmar que:',
      alt: [
        ['o processo é a entidade passiva, gravada no disco, e o PCB guarda o código, os dados e a pilha do programa;', 'Está invertida: passivo é o programa, e o processo é a instância em execução. E código, dados e pilha são partes da imagem; o PCB guarda identificação, estado do processador e controle.'],
        ['cada programa corresponde a exatamente um processo, e numa troca o contexto do processo que sai é salvo na pilha de usuário do próximo;', 'Um mesmo programa pode originar vários processos. E o contexto vai para o PCB do próprio processo, nunca para a pilha de outro.'],
        ['o PCB guarda só PC, IR e PSW, e o restante do estado se perde, de modo que o processo recomeça do início quando volta à CPU;', 'O PCB guarda muito mais (identificação e controle), e todo o contexto é preservado. O processo continua do ponto onde parou.'],
        ['a imagem do processo é formada apenas pelo PCB, porque código e dados ficam sempre no disco e são lidos a cada instrução;', 'A imagem inclui código, dados, pilha e PCB. Com memória virtual ela pode estar parcialmente na memória, mas não é lida do disco a cada instrução.'],
        ['o programa é passivo e o processo é a instância em execução (um programa pode originar vários processos); a imagem reúne código, dados, pilha e PCB, e o PCB guarda identificação, estado do processador e controle — é nele que o contexto é salvo numa troca de processo.', 'É o que permite interromper um processo e retomá-lo depois como se nada tivesse acontecido: o contexto vai para o PCB e volta dele.']
      ],
      c: 4
    },
    {
      nv: 1, aula: 'Aula 3 — estados, transições e o ps do Linux',
      fontes: ['S1 Q8', 'S1 Q15', 'S3 Q7', 'S3 Q9', 'S4 Q8', 'S5 Q7'],
      enun: 'Sobre os estados de um processo, é correto afirmar que:',
      alt: [
        ['um processo bloqueado de alta prioridade vai direto para Executando quando o evento ocorre, e a transição Executando → Pronto acontece quando o processo pede E/S;', 'Não existe Bloqueado → Executando: o evento leva a Pronto, e só o despachante entrega a CPU. E pedir E/S leva a Bloqueado, não a Pronto.'],
        ['no modelo de sete estados, se o evento de um processo em Bloqueado/Suspenso ocorre e falta memória, ele permanece em Bloqueado/Suspenso; e no ps do Linux, D indica deadlock;', 'O processo passa a Pronto/Suspenso, e o SO fica sabendo que ele pode executar quando voltar à memória. E D é sono não interrompível (em geral E/S de disco), não deadlock.'],
        ['não existe Bloqueado → Executando: o evento leva a Pronto (ou, se o processo estiver suspenso, de Bloqueado/Suspenso a Pronto/Suspenso); Executando → Pronto ocorre por fim de fatia ou preempção; e no ps do Linux R engloba Executando e Pronto;', 'Quem acorda não fura a fila: vai para Pronto. Executando → Pronto é “tempo esgotado” (o processo só perdeu a vez). E o Linux junta os dois em R; a diferença é só quem está na CPU agora.'],
        ['os estados Novo e Saída existem para separar processos de usuário de processos de sistema, e no ps o estado Z indica processo suspenso por swapping;', 'Novo controla a admissão e Saída preserva código de saída e estatísticas até a coleta. Z é zumbi, e o Linux nem mostra um estado de “suspenso por swapping”.'],
        ['ao terminar, o PCB do processo é apagado no mesmo instante, e no ps o estado T indica um processo terminado cujo PCB já foi liberado;', 'Ao terminar o processo vai para Saída (zumbi, Z), e o PCB espera o <code>wait()</code> do pai. T é processo parado (Ctrl+Z ou SIGSTOP).']
      ],
      c: 2
    },
    {
      nv: 1, aula: 'Aula 4 — o que pertence a quem; ULT × KLT; casos reais',
      fontes: ['S1 Q10', 'S1 Q11', 'S2 Q9', 'S2 Q10', 'S3 Q10', 'S4 Q9', 'S4 Q10', 'S5 Q9', 'S5 Q10'],
      enun: 'Sobre threads, é correto afirmar que:',
      alt: [
        ['cada thread tem contexto (PC, registradores), pilha e TCB próprios, enquanto espaço de endereçamento, arquivos abertos e credenciais pertencem ao processo; com KLTs (modelo 1:1, usado por Linux e Windows), o kernel escalona cada thread, que pode rodar em paralelo, e o bloqueio de uma não para as demais;', 'A thread é a unidade de execução e o processo é o dono dos recursos. No 1:1, o kernel vê cada thread, o que dá paralelismo real e bloqueio individual, ao preço de passar pelo kernel a cada operação.'],
        ['threads do mesmo processo têm espaços de endereçamento distintos, o que dispensa sincronização; com ULTs, um read() bloqueante para só a thread que o fez;', 'Threads do mesmo processo compartilham um único espaço de endereçamento, e por isso precisam de sincronização. Com ULTs puras, o <code>read()</code> bloqueante para o processo inteiro.'],
        ['cada thread tem sua própria tabela de arquivos abertos e suas próprias credenciais, e no Linux as pthreads são ULTs implementadas pela biblioteca C, invisíveis ao kernel;', 'Arquivos abertos e credenciais são do processo. E no Linux cada pthread é uma KLT, criada por <code>clone()</code> e visível em <code>ps -L</code>.'],
        ['KLTs não exigem troca de modo para criar ou trocar threads, e no Windows o escalonador despacha processos enquanto as threads são geridas em modo usuário;', 'Criar e trocar KLTs exige entrar no kernel, que é o preço delas. E no Windows o escalonador despacha threads, nunca processos.'],
        ['variáveis globais são privativas de cada thread, e pthread_join encerra imediatamente a thread indicada;', 'Variáveis globais estão na memória compartilhada (daí as corridas). E <code>pthread_join</code> espera a thread terminar, como o <code>wait()</code> dos processos.']
      ],
      c: 0
    },
    {
      nv: 1, aula: 'Aula 5 — vocabulário da concorrência',
      fontes: ['S1 Q12', 'S2 Q11', 'S4 Q11', 'S5 Q11'],
      enun: 'Associe cada situação ao termo correto:<br>(I) dois fluxos ficam bloqueados para sempre, cada um esperando algo que só o outro pode liberar;<br>(II) os fluxos mudam de estado o tempo todo, em resposta uns aos outros, sem realizar trabalho útil;<br>(III) um fluxo pronto é sistematicamente preterido e nunca chega a executar;<br>(IV) o resultado depende da ordem de acesso concorrente a dados compartilhados, com ao menos uma escrita.<br>A associação correta é:',
      alt: [
        ['I – livelock; II – deadlock; III – starvation; IV – condição de corrida.', 'I e II estão trocados. No deadlock os fluxos ficam parados (bloqueados); no livelock eles se mexem o tempo todo sem progredir.'],
        ['I – deadlock; II – starvation; III – livelock; IV – exclusão mútua.', 'II e III estão trocados, e IV não é exclusão mútua: exclusão mútua é a garantia que evita a corrida, não o problema.'],
        ['I – starvation; II – livelock; III – deadlock; IV – condição de corrida.', 'I e III estão trocados. Starvation é um fluxo preterido enquanto os outros progridem; deadlock é ninguém progredir por espera circular.'],
        ['I – deadlock; II – livelock; III – starvation; IV – condição de corrida.', 'Deadlock (parados em espera circular), livelock (ativos sem progredir), starvation (um fluxo preterido indefinidamente) e condição de corrida (resultado dependente da intercalação). A garantia contra o último é a exclusão mútua: no máximo um fluxo por vez na seção crítica.'],
        ['I – deadlock; II – livelock; III – condição de corrida; IV – starvation.', 'III e IV estão trocados: preterição indefinida é starvation, e resultado dependente da ordem de acesso é condição de corrida.']
      ],
      c: 3
    },
    {
      nv: 2, aula: 'Aula 1 — técnicas de E/S e DMA',
      fontes: ['S1 Q3', 'S5 Q13'],
      enun: 'Um disco transfere registros de 2048 bytes. Com E/S por interrupção há uma interrupção por byte; com DMA, uma única interrupção por registro. Cada interrupção custa 1,5 µs de CPU. O número de interrupções e o tempo de CPU gasto por registro em cada técnica são:',
      alt: [
        ['por interrupção: 1 interrupção e 1,5 µs; DMA: 2048 interrupções e 3072 µs', 'Está invertida. É a E/S por interrupção que paga uma interrupção por byte; o DMA interrompe uma vez só.'],
        ['por interrupção: 2048 interrupções e 3072 µs; DMA: 1 interrupção e 1,5 µs', 'Por interrupção: 2048 × 1,5 = 3072 µs por registro. Com DMA, 1 × 1,5 = 1,5 µs, cerca de 2000 vezes menos CPU, porque o controlador move os dados e só avisa no final.'],
        ['por interrupção: 2048 interrupções e 2048 µs; DMA: 1 interrupção e 1,5 µs', 'O número de interrupções está certo, mas o tempo não: cada uma custa 1,5 µs, logo 2048 × 1,5 = 3072 µs.'],
        ['por interrupção: 2048 interrupções e 3072 µs; DMA: 2048 interrupções e 3072 µs', 'O DMA existe justamente para não interromper a CPU a cada byte: o controlador transfere o registro inteiro e interrompe uma vez.'],
        ['por interrupção: 1024 interrupções e 1536 µs; DMA: 1 interrupção e 1,5 µs', 'Nada no enunciado agrupa dois bytes por interrupção. É uma interrupção por byte: 2048 interrupções.']
      ],
      c: 1
    },
    {
      nv: 2, aula: 'Aula 2 — quanto rende a multiprogramação',
      fontes: ['S1 Q14', 'S4 Q14'],
      enun: 'Pelo modelo U ≈ 1 − p<sup>n</sup>, com cada programa passando p = 0,6 do tempo esperando E/S: qual é a utilização da CPU com n = 2 programas na memória, e qual é o <em>menor</em> n para atingir pelo menos 90%?',
      alt: [
        ['36% e n = 4', '36% = 0,6² é a probabilidade de os dois programas estarem em E/S ao mesmo tempo, ou seja, a ociosidade. A utilização é 1 − 0,36 = 64%. E n = 4 dá só 87%.'],
        ['64% e n = 4', 'Os 64% estão certos, mas n = 4 dá 1 − 0,6⁴ = 1 − 0,1296 ≈ 87,0%, abaixo de 90%.'],
        ['64% e n = 5', 'n = 2: 1 − 0,36 = 64%. n = 4: 1 − 0,1296 ≈ 87,0% (não basta). n = 5: 1 − 0,0778 ≈ 92,2%. Logo o menor n é 5.'],
        ['84% e n = 3', 'Trocou p por 1 − p: 1 − 0,4² = 84% e 1 − 0,4³ = 93,6% valeriam se 0,6 fosse o tempo de CPU. O enunciado diz que 0,6 é o tempo em E/S.'],
        ['80% e n = 5', 'O n = 5 está certo, mas 80% = 2 × 0,4 soma as utilizações como se os dois programas nunca esperassem E/S ao mesmo tempo. O modelo é probabilístico: U = 1 − p<sup>n</sup>.']
      ],
      c: 2
    },
    {
      nv: 2, aula: 'Aula 3 — troca de modo × troca de processo; custos',
      fontes: ['S2 Q15', 'S2 Q16', 'S3 Q15', 'S5 Q15'],
      enun: 'Sobre troca de modo e troca de processo, é correto afirmar que:',
      alt: [
        ['um read() bloqueante provoca apenas troca de modo, pois o processo continua sendo o mesmo depois que o kernel atende o pedido;', 'O <code>read()</code> bloqueante leva o processo a Bloqueado, e o SO despacha outro: há troca de processo.'],
        ['a troca de processo custa o mesmo que uma troca de modo, já que nas duas o hardware salva automaticamente todos os registradores;', 'O hardware salva só PSW e PC. A troca de processo inclui trocas de modo e ainda PCB, filas, mapas de memória e o custo indireto de caches e TLB frios.'],
        ['o custo do despachante de cerca de 46% no traço da Aula 3 mostra que a multiprogramação desperdiça quase metade da CPU em qualquer sistema real;', 'Os 46% são artefato do quantum de 6 instruções do exemplo. Com quanta reais (milhões de instruções), o custo cai para cerca de 1% ou menos.'],
        ['trocar entre threads do mesmo processo custa mais que trocar de processo, porque cada thread tem seu próprio espaço de endereçamento a ser carregado;', 'Threads do mesmo processo compartilham o espaço de endereçamento. Por isso trocar entre elas é mais barato: não há recarga da MMU nem flush da TLB.'],
        ['uma interrupção de relógio que não esgota o quantum causa troca de modo sem troca de processo; já na troca de processo o custo indireto (caches e TLB frios) costuma superar o trabalho direto de alguns microssegundos, e é esse custo fixo que impede fatias de tempo curtas demais;', 'Ganhar o controle não obriga o SO a trocar de processo. Quando troca, o processo novo começa “frio” e sofre faltas até reaquecer, e daí vêm a afinidade de núcleo e o cuidado ao escolher o quantum.']
      ],
      c: 4
    },
    {
      nv: 2, aula: 'Aula 4 — lei de Amdahl; Amdahl × Gustafson',
      fontes: ['S1 Q16', 'S3 Q18', 'S5 Q16'],
      enun: 'Um programa tem fração paralelizável f = 0,95 e é executado, com o <em>mesmo</em> tamanho de problema, em N = 8 núcleos. Pela lei de Amdahl, o ganho de velocidade e o teto do ganho (N → ∞) são, aproximadamente:',
      alt: [
        ['5,9× e 20×', 'S = 1/[(1 − f) + f/N] = 1/(0,05 + 0,95/8) = 1/0,16875 ≈ 5,9×. Teto: 1/(1 − f) = 1/0,05 = 20×. Para subir o teto, só reduzindo a fração serial.'],
        ['7,65× e 20×', '7,65 = 0,05 + 0,95 × 8 é o ganho escalado de Gustafson, que cresce o problema junto com N e mede vazão. Com o problema fixo, vale Amdahl: ≈ 5,9×.'],
        ['8× e sem teto', 'Ganho linear e ilimitado só com f = 1. Com 5% serial, o ganho é sublinear e tem teto de 20×.'],
        ['5,9× e 95×', 'O ganho está certo, mas o teto é 1/(1 − f) = 1/0,05 = 20×, e não 95×.'],
        ['7,6× e 8×', '7,6 = 0,95 × 8 aplica o ganho só à parte paralela e esquece a serial. E o teto de Amdahl não é N: é 1/(1 − f) = 20×.']
      ],
      c: 0
    },
    {
      nv: 3, aula: 'Aula 5 — leitores/escritores, monitores, mensagens e as tentativas de software',
      fontes: ['S2 Q17', 'S2 Q19', 'S3 Q17', 'S4 Q19', 'S5 Q17'],
      enun: 'Considere as afirmações:<br>I. Na solução de leitores/escritores com prioridade a leitores, só o primeiro leitor tranca <code>wsem</code> e só o último o libera; enquanto chegarem leitores, os escritores podem esperar para sempre.<br>II. Em um monitor, <code>cwait(c)</code> bloqueia o fluxo mantendo a trava do monitor, e por isso o teste da condição pode ser escrito com <code>if</code>.<br>III. Com uma caixa postal que contém uma única mensagem, um <code>receive</code> bloqueante antes da seção crítica e um <code>send</code> depois garantem exclusão mútua entre quaisquer processos, mesmo em máquinas diferentes.<br>IV. Na quarta tentativa de exclusão mútua por software (cada processo baixa a própria flag, pausa e a levanta de novo enquanto a do outro estiver levantada), o defeito é deadlock.<br>Estão corretas:',
      alt: [
        ['apenas I e II', 'II é falsa: <code>cwait</code> libera o monitor enquanto o fluxo dorme (senão ninguém entraria para mudar a condição), e o teste precisa de <code>while</code>, porque a condição pode ter mudado quando o fluxo acorda (signal-and-continue).'],
        ['apenas II e IV', 'As duas são falsas. II: <code>cwait</code> libera o monitor, e o teste exige <code>while</code>. IV: os processos não ficam parados, baixam e levantam as flags sem parar; é livelock, não deadlock.'],
        ['apenas I, III e IV', 'I e III são verdadeiras, mas IV não: na quarta tentativa os processos continuam mudando de estado sem entrar, ou seja, livelock. O conserto é o desempate <code>turn</code> (Dekker, Peterson).'],
        ['apenas I e III', 'I: os leitores do meio entram “de graça” e os escritores sofrem starvation. III: a mensagem é uma ficha; <code>receive</code> faz o papel de <code>semWait</code> e <code>send</code> o de <code>semSignal</code>, sem memória compartilhada. II é falsa (<code>cwait</code> libera o monitor; exige <code>while</code>) e IV também (é livelock).'],
        ['I, II, III e IV', 'II e IV são falsas. <code>cwait</code> libera o monitor (e o teste exige <code>while</code>), e a quarta tentativa produz livelock, não deadlock.']
      ],
      c: 3
    },
    {
      nv: 3, aula: 'Aula 3 — fork(), copy-on-write e o zumbi',
      fontes: ['S1 Q9', 'S1 Q18', 'S2 Q18', 'S4 Q15', 'S5 Q8'],
      enun: 'Considere o programa abaixo, executado no Linux. Sobre o que acontece durante os 60 s do <code>sleep</code> e o que é impresso, é correto afirmar que:',
      cod: 'int x = 10;                         /* variavel global */\n\nint main(void) {\n    pid_t p = fork();\n    if (p == 0) {                   /* filho */\n        x = x + 1;\n        printf("filho: x = %d\\n", x);\n        exit(0);\n    }\n    sleep(60);                      /* pai dorme 60 s sem chamar wait() */\n    printf("pai: x = %d\\n", x);\n    wait(NULL);\n    return 0;\n}',
      alt: [
        ['o pai imprime x = 11, porque pai e filho compartilham as páginas depois do fork(); durante o sleep, o filho aparece no ps com estado S;', 'O compartilhamento por copy-on-write dura só até a primeira escrita: a página de x é duplicada quando o filho escreve, e o pai continua vendo 10. E o filho já terminou, então aparece como Z, não S.'],
        ['o filho imprime x = 11 e o pai x = 10: com copy-on-write só a página de x é copiada, na escrita do filho; durante o sleep o filho é zumbi (Z no ps), e um kill -9 nele não tem efeito — ele some quando o pai chama wait() ou, se o pai terminar antes, quando o PID 1 o adota e recolhe;', 'Para o programa, as memórias são separadas (o COW só torna o <code>fork()</code> barato). O filho terminou e o pai está vivo sem ter chamado <code>wait()</code>: é zumbi. Não se mata o que já está morto, e a solução está sempre no pai.'],
        ['o fork() copia imediatamente toda a memória do pai, e durante o sleep o filho é órfão, pois já terminou, sendo adotado pelo PID 1;', 'Com copy-on-write nada é copiado no <code>fork()</code>. E órfão é o filho cujo pai morreu; aqui o pai está vivo (dormindo), então o filho que terminou é zumbi.'],
        ['o filho imprime x = 11 e o pai x = 10; durante o sleep o filho aparece como Z e pode ser removido com kill -9, que força a liberação do seu PCB;', 'A saída está certa, mas o <code>kill -9</code> não tem efeito sobre um zumbi, que não executa mais nada. Quem libera o PCB é o <code>wait()</code> do pai.'],
        ['como o pai não testa o retorno do fork() antes do sleep, ele também executa o bloco do if e imprime x = 11;', 'O pai testa, sim: no pai <code>fork()</code> devolve o PID do filho (≠ 0), então ele pula o <code>if</code>. Só o filho, que recebe 0, entra no bloco.']
      ],
      c: 1
    },
    {
      nv: 4, aula: 'Aula 5 — produtor–consumidor; a ordem dos semWait',
      fontes: ['S1 Q17', 'S1 Q19', 'S5 Q19'],
      enun: 'No produtor–consumidor com buffer finito de 3 posições, o produtor está correto, mas o consumidor foi escrito com os <code>semWait</code> em outra ordem. A análise correta é:',
      cod: '/* s = 1 (exclusao mutua), n = 0 (itens), e = 3 (vagas) */\nprodutor() {                    consumidor() {\n  while (true) {                  while (true) {\n    produz(item);                   semWait(s);\n    semWait(e);                     semWait(n);\n    semWait(s);                     retira(item);\n    insere(item);                   semSignal(s);\n    semSignal(s);                   semSignal(e);\n    semSignal(n);                   consome(item);\n  }                               }\n}                               }',
      alt: [
        ['o código está correto: como semWait e semSignal são atômicos, a ordem entre eles não importa;', 'Cada operação é atômica, mas a ordem importa: bloquear em n segurando s impede o produtor de inserir o item que acordaria o consumidor.'],
        ['há deadlock quando o buffer enche: o produtor bloqueia em semWait(e) segurando s, e o consumidor não consegue retirar;', 'Esse seria o erro espelhado, no produtor. Aqui o produtor está correto: espera por vaga (e) antes de pegar s, então nunca bloqueia segurando a trava.'],
        ['há deadlock quando o consumidor encontra o buffer vazio: ele toma s (s: 1 → 0), bloqueia em semWait(n) (n: 0 → −1) sem devolver s, e o produtor — único capaz de criar itens — bloqueia em semWait(s) (s: 0 → −1); o erro é intermitente, pois com itens no buffer tudo funciona;', 'Regra geral: o semáforo de contagem (n ou e) vem sempre antes do de exclusão mútua (s). Nunca se bloqueia numa condição segurando a trava. Como só aparece com o buffer vazio, o erro pode passar nos testes.'],
        ['há livelock com o buffer vazio: consumidor e produtor alternam a posse de s indefinidamente, sem progresso;', 'Ninguém alterna nada: os dois ficam bloqueados (s = −1, n = −1). Sem mudança de estado, é deadlock, não livelock.'],
        ['não há travamento, mas há starvation do produtor, que só é atendido depois que o consumidor desiste de esperar;', '<code>semWait</code> não tem desistência: o consumidor fica bloqueado em n para sempre, segurando s. O produtor nunca será atendido, o que é deadlock.']
      ],
      c: 2
    },
    {
      nv: 4, aula: 'Aula 4 — ULT × KLT e falso compartilhamento; Aula 1 — coerência de cache',
      fontes: ['S1 Q20', 'S2 Q20', 'S4 Q20', 'S5 Q20'],
      enun: 'O laço abaixo é executado de duas formas em uma máquina de 8 núcleos: (A) com 8 threads de usuário puras (ULT) e (B) com 8 pthreads no Linux (KLTs, modelo 1:1). As duas versões dão o resultado correto, mas A leva aproximadamente o tempo da versão sequencial e B é ainda mais lenta que a sequencial. A explicação correta é:',
      cod: 'long soma[8];                 /* 8 x 8 B = 64 B = UMA linha de cache */\nvoid *trabalha(void *arg) {\n    int id = *(int *)arg;\n    for (long i = 0; i < 100000000; i++)\n        soma[id] += i;        /* cada thread escreve somente na sua posicao */\n    return NULL;\n}',
      alt: [
        ['A e B sofrem de condição de corrida sobre soma[]; protegendo o laço com um mutex, as duas passariam a ter ganho de 8×;', 'Não há corrida: cada thread escreve só em <code>soma[id]</code>, e o enunciado diz que o resultado é correto. Um mutex serializaria o laço e deixaria tudo ainda mais lento.'],
        ['em A a biblioteca distribui as ULTs pelos 8 núcleos, mas o custo das trocas anula o ganho; em B há deadlock parcial entre as threads;', 'A biblioteca de ULTs não pode distribuir nada entre núcleos, porque o kernel só vê um processo. E sem travas não há deadlock; B termina com o resultado correto.'],
        ['as duas são limitadas pela lei de Amdahl: a fração serial do programa impede qualquer ganho, em A e em B;', 'O laço é praticamente todo paralelo (f ≈ 1), e Amdahl preveria quase 8×. Os efeitos aqui (falta de paralelismo real em A, coerência de cache em B) não aparecem na lógica do programa.'],
        ['em A o kernel escalona cada ULT em um núcleo, mas o falso compartilhamento a atrasa; em B as KLTs ficam todas em um só núcleo por herdarem a afinidade do processo;', 'Está trocado. O kernel não enxerga ULTs (A roda em um núcleo de cada vez), e as KLTs de B são escalonadas individualmente em núcleos diferentes, e é justamente por isso que disputam a linha de cache.'],
        ['em A o kernel enxerga um único processo e o roda em um núcleo de cada vez, então as 8 ULTs apenas se intercalam (sem paralelismo real); em B há paralelismo real, mas os 8 contadores ocupam uma só linha de cache e cada escrita a invalida nos outros núcleos (falso compartilhamento) — corrige-se com preenchimento, uma linha de cache por contador;', 'São as duas armadilhas juntas. Em A falta paralelismo real (desvantagem das ULTs puras). Em B o paralelismo existe, mas a linha de cache “pinga” entre os núcleos. A correção: <code>struct { long v; char pad[56]; } soma[8];</code>.']
      ],
      c: 4
    }
  ]
});
