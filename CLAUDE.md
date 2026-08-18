# Word Frequency App

## Descrição

App de nível iniciante que recebe um bloco de texto (digitado ou colado, até
2048 caracteres), conta a frequência de cada palavra ao clicar em "Translate"
e exibe o resultado em uma tabela ordenada de forma decrescente por
frequência. Especificação completa em [app.md](app.md).

## Stack

- **Frontend:** HTML + CSS + JavaScript puro (Vanilla JS), sem framework.
- **Build/dev server:** Vite.
- **Testes:** Vitest.
- **Gráfico (Fase 6):** Chart.js (bar chart).
- **Word Cloud (Fase 8):** biblioteca `wordcloud` (wordcloud2.js), renderizada
  em canvas.
- **Backend (Fase 7, só quando necessário):** Node.js + Express como proxy
  simples para buscar e extrair texto de uma URL (contorna CORS).
- **Cores/tema:** paleta sequencial azul + modo escuro automático
  (`prefers-color-scheme`), tokens definidos em `js/theme.js` e `css/style.css`.

Não usar React/Svelte a menos que o escopo cresça além do previsto — o app
core é simples o suficiente para vanilla JS.

## Fases de desenvolvimento

1. ✅ **Estrutura básica (UI estática):** layout com textarea, botão
   "Translate" e tabela vazia, sem lógica.
2. ✅ **Validação de entrada:** erro ao enviar campo vazio; limite de 2048
   caracteres no textarea.
3. ✅ **Lógica de contagem de palavras:** normalizar texto (lowercase, remover
   pontuação), tokenizar e contar ocorrências.
4. ✅ **Exibição da tabela:** popular a tabela dinamicamente, ordenada por
   frequência decrescente.
5. ✅ **Polimento e testes manuais:** casos-limite (texto só com espaços,
   pontuação excessiva, limite exato de caracteres, maiúsculas/minúsculas,
   empates de frequência).
6. ✅ **Bônus — gráfico:** column chart (Chart.js) dos 15 termos mais
   frequentes, alimentado pelos mesmos dados da tabela.
7. ✅ **Bônus — análise por URL:** toggle Text/URL na UI; proxy backend
   (Express, `server/proxy.js`) busca a página e extrai texto puro,
   reaproveitando a lógica de contagem da Fase 3.
8. ✅ **Bônus — Word Cloud e polimento visual:** abas Bar chart / Word Cloud;
   cor por frequência via rampa sequencial (paleta acessível, validada contra
   contraste e CVD); modo escuro automático; linha de estatísticas (total de
   palavras / únicas).

## Estrutura de pastas

```
world_fee/
├── app.md
├── CLAUDE.md
├── index.html
├── package.json
├── css/
│   └── style.css
├── js/
│   ├── app.js           # entrada, orquestra eventos da UI, abas e alternância text/URL
│   ├── wordCounter.js    # lógica pura de contagem/ordenação/estatísticas
│   ├── ui.js             # renderização da tabela e mensagens de erro
│   ├── chart.js          # renderização do gráfico de barras (Chart.js)
│   ├── wordCloud.js       # renderização da word cloud (wordcloud2.js)
│   ├── theme.js           # paleta de cores e helpers de tema (claro/escuro)
│   └── urlFetcher.js      # cliente HTTP para o proxy backend
├── tests/
│   ├── wordCounter.test.js
│   └── theme.test.js
└── server/
    └── proxy.js          # proxy Express: busca URL e extrai texto (contorna CORS)
```

## Comandos para rodar e testar

```bash
npm install          # instala dependências
npm run dev           # inicia o servidor de desenvolvimento (Vite) em :5173
npm run server         # inicia o proxy backend (Express) em :3001 — necessário para o modo URL
npm run test           # roda a suíte de testes (Vitest)
npm run test:watch     # testes em modo watch durante o desenvolvimento
npm run build           # build de produção
```

Para usar o modo URL, `npm run dev` e `npm run server` precisam estar
rodando simultaneamente (em terminais separados).

## Convenções de código

- **Idioma:** nomes de variáveis, funções e arquivos em inglês; comentários e
  mensagens de commit em português.
- **Lógica separada da UI:** funções puras de contagem/ordenação em
  `wordCounter.js` não devem tocar no DOM; `ui.js` cuida só de renderização.
- **Sem comentários óbvios:** só comentar o que não é evidente pelo código
  (uma decisão não óbvia, um workaround).
- **Testes:** toda função pura em `wordCounter.js` deve ter teste
  correspondente antes de ser considerada concluída.
- **Nomenclatura:** `camelCase` para variáveis e funções, `kebab-case` para
  classes CSS.
- **Commits:** pequenos e por fase, seguindo a divisão definida acima.
