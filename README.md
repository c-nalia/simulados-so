# Simulados de Sistemas Operacionais (UNESP 2026/2)

Quiz interativo para estudar para a prova de Sistemas Operacionais, com conteúdo das Aulas 1 a 5: hardware, visão geral de SO, processos, threads e concorrência.

O site traz:

- **Simulados 1 a 5**: os cinco simulados da disciplina, com 20 questões de múltipla escolha cada;
- **Simulado unificado**: uma prova possível em que cada questão junta as questões parecidas dos cinco simulados. Ele mantém a mesma estrutura (12 fáceis, 4 intermediárias, 2 avançadas, 2 super avançadas), e cada questão indica de quais questões originais veio. Um clique abre a questão original.

Depois que você responde, **todas as alternativas** aparecem explicadas: por que a certa está certa e por que cada errada está errada.

## Como usar

- **Correção na hora**: cada questão é corrigida assim que você marca uma alternativa.
- **Correção no fim**: funciona como na prova. Você marca tudo (dá para trocar a resposta) e clica em *Entregar prova* para ver a nota.
- **Embaralhar alternativas**: muda a ordem das letras, para não decorar a posição da resposta.
- **Mostrar só as erradas / só as em branco**: serve para revisar.
- A **folha de respostas** ao lado mostra o que já foi marcado (azul), acertado (verde) e errado (vermelho). Clique numa bolinha para ir até a questão.

O progresso fica salvo no navegador (localStorage). *Refazer este simulado* apaga as respostas daquele simulado.

## Rodar localmente

Não precisa de build nem de servidor: basta abrir o `index.html` no navegador.

## Publicar no GitHub Pages

1. Crie um repositório vazio no GitHub e, dentro desta pasta, rode:
   ```bash
   git init -b main
   git add .
   git commit -m "Simulados de SO: quiz interativo e simulado unificado"
   git remote add origin https://github.com/<seu-usuario>/<nome-do-repo>.git
   git push -u origin main
   ```
2. No repositório, vá em **Settings → Pages**, em *Source* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. O site fica em `https://<seu-usuario>.github.io/<nome-do-repo>/`. Cada simulado tem link próprio: `#s1` a `#s5` e `#unificado`.

## Estrutura

```
index.html                       página única
assets/css/style.css             estilo
assets/js/app.js                 lógica do quiz
assets/js/dados/simulado-N.js    questões de cada simulado
assets/js/dados/simulado-unificado.js
```

## Adicionar ou corrigir questões

Cada arquivo em `assets/js/dados/` acrescenta um simulado a `window.SIMULADOS`. Formato de uma questão:

```js
{
  nv: 1,                                  // 1 fácil, 2 intermediário, 3 avançado, 4 super avançado
  aula: 'Aula 1 — registradores',         // aula de origem
  enun: 'Enunciado (aceita HTML simples)',
  cod: 'trecho de código (opcional)',
  fontes: ['S1 Q1', 'S3 Q1'],             // só no unificado: questões originais
  alt: [
    ['texto da alternativa (a)', 'por que está certa ou errada'],
    // ... (b) a (e)
  ],
  c: 2                                    // índice da correta (0 = a, 1 = b, ...)
}
```

Para um simulado novo, crie o arquivo, inclua o `<script>` no `index.html` e adicione o `id` em `ORDEM_ABAS`, no `app.js`.
