# 🟨 Fundamentos de JavaScript

Repositório didático aberto e independente para o estudo dos **fundamentos de JavaScript**, combinando explicações teóricas em Markdown com exemplos práticos executados diretamente no navegador.

A proposta é aprender os conceitos de forma **progressiva e prática**, permitindo que cada conteúdo seja estudado, testado e modificado pelo estudante, além de servir como base reutilizável para professores e disciplinas de desenvolvimento web.

---

## 🎯 Objetivo Geral

Proporcionar ao estudante o domínio dos fundamentos da linguagem JavaScript no ambiente do navegador, evoluindo da **lógica de programação** para a **manipulação do DOM**, **tratamento de eventos e formulários**, **persistência local de dados** e **consumo de APIs**.

## 🎓 Objetivos de Aprendizagem

Ao concluir o percurso deste repositório, espera-se que o estudante seja capaz de:

- Declarar variáveis e utilizar corretamente os tipos primitivos e estruturas básicas da linguagem.
- Aplicar operadores, estruturas condicionais e laços de repetição na resolução de problemas.
- Organizar código reutilizável com funções, arrays e objetos.
- Selecionar, alterar e criar elementos HTML dinamicamente por meio do DOM.
- Responder a interações do usuário com eventos e processar dados de formulários.
- Persistir informações no navegador utilizando `localStorage` e JSON.
- Realizar requisições HTTP assíncronas com `fetch` e `async/await`.

---

## 📚 Conteúdos Abordados e Navegação

Cada aula contém explicações conceituais, exemplos de código, um **exercício prático** e um **desafio** de aprofundamento.

| # | Aula | Principais Conceitos | Exemplo Prático |
|---|---|---|---|
| 1️⃣ | [Variáveis e Tipos](aulas/01-variaveis-e-tipos.md) | `let`, `const`, `string`, `number`, `boolean`, `typeof` | [01-variaveis-tipos.js](exemplos/01-variaveis-tipos.js) |
| 2️⃣ | [Operadores](aulas/02-operadores.md) | Aritméticos, comparação, lógicos e atribuição | [02-operadores.js](exemplos/02-operadores.js) |
| 3️⃣ | [Condicionais](aulas/03-condicionais.md) | `if`, `else`, `else if`, `switch`, ternário | [03-condicionais.js](exemplos/03-condicionais.js) |
| 4️⃣ | [Repetições](aulas/04-repeticoes.md) | `for`, `while`, `do...while`, `break`, `continue` | [04-repeticoes.js](exemplos/04-repeticoes.js) |
| 5️⃣ | [Funções](aulas/05-funcoes.md) | Declaração, parâmetros, retorno e arrow functions | [05-funcoes.js](exemplos/05-funcoes.js) |
| 6️⃣ | [Arrays](aulas/06-arrays.md) | Métodos e manipulação de listas (`filter`, `forEach`, etc.) | [06-arrays.js](exemplos/06-arrays.js) |
| 7️⃣ | [Objetos](aulas/07-objetos.md) | Propriedades, métodos e `this` | [07-objetos.js](exemplos/07-objetos.js) |
| 8️⃣ | [DOM](aulas/08-dom.md) | Seleção e manipulação de elementos HTML | [08-dom.js](exemplos/08-dom.js) |
| 9️⃣ | [Eventos](aulas/09-eventos.md) | `click`, `input`, `change`, `submit` e outros | [09-eventos.js](exemplos/09-eventos.js) |
| 🔟 | [Formulários](aulas/10-formularios.md) | Captura, validação e processamento de dados | [10-formularios.js](exemplos/10-formularios.js) |
| 1️⃣1️⃣ | [LocalStorage](aulas/11-localstorage.md) | Persistência de dados no navegador e JSON | [11-localstorage.js](exemplos/11-localstorage.js) |
| 1️⃣2️⃣ | [Fetch e APIs](aulas/12-fetch-e-apis.md) | Requisições HTTP, `async/await` e tratamento de erros | [12-fetch-api.js](exemplos/12-fetch-api.js) |

### Laboratórios e Atividades Práticas

- **Laboratório Interativo (DOM, Eventos e Formulários):** [exemplos/index.html](exemplos/index.html)
- **Exemplo Inicial (Integração HTML + JavaScript):** [exemplos/introducao-html-js/index.html](exemplos/introducao-html-js/index.html) e [script.js](exemplos/introducao-html-js/script.js)
- **Exercícios e Desafios:** disponíveis ao final de cada arquivo na pasta [`aulas/`](aulas/).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estruturação das páginas de laboratório.
- **JavaScript (ES6+)** — Linguagem base dos exemplos e atividades.
- **Browser DevTools (Console)** — Ambiente de execução, inspeção e depuração.

---

## 📁 Estrutura do Repositório

```text
aula-javascript/
│
├── aulas/
│   ├── 01-variaveis-e-tipos.md
│   ├── 02-operadores.md
│   ├── 03-condicionais.md
│   ├── 04-repeticoes.md
│   ├── 05-funcoes.md
│   ├── 06-arrays.md
│   ├── 07-objetos.md
│   ├── 08-dom.md
│   ├── 09-eventos.md
│   ├── 10-formularios.md
│   ├── 11-localstorage.md
│   └── 12-fetch-e-apis.md
│
├── exemplos/
│   ├── introducao-html-js/
│   │   ├── index.html
│   │   └── script.js
│   ├── index.html
│   ├── 01-variaveis-tipos.js
│   ├── 02-operadores.js
│   ├── 03-condicionais.js
│   ├── 04-repeticoes.js
│   ├── 05-funcoes.js
│   ├── 06-arrays.js
│   ├── 07-objetos.js
│   ├── 08-dom.js
│   ├── 09-eventos.js
│   ├── 10-formularios.js
│   ├── 11-localstorage.js
│   └── 12-fetch-api.js
│
└── README.md
```

---

## 🚀 Orientações de Utilização

### Para estudantes

1. **Estude a teoria:** leia o arquivo Markdown correspondente na pasta [`aulas/`](aulas/).
2. **Execute os exemplos:**
   - Para as aulas **01 a 07**, **11** e **12**, abra o arquivo `.js` correspondente na pasta [`exemplos/`](exemplos/) e execute ou teste seus trechos no **Console** do navegador (ou com Node.js).
   - Para as aulas **08 a 10**, abra [`exemplos/index.html`](exemplos/index.html) no navegador e interaja com os elementos da página com o DevTools aberto (`F12` ou `Ctrl + Shift + I`).
   - Para visualizar uma integração simples inicial entre HTML e JavaScript, abra [`exemplos/introducao-html-js/index.html`](exemplos/introducao-html-js/index.html).
3. **Experimente:** altere valores, execute novamente e observe por que o resultado mudou.
4. **Pratique:** resolva o **Exercício** e o **Desafio** propostos ao final de cada aula.

### Para professores

Este material foi estruturado de forma modular e independente de instituição de ensino, podendo ser adotado integralmente ou adaptado como apoio a disciplinas de programação web, oficinas introdutórias ou roteiros de estudo dirigido.

---

## 📖 Referências Técnicas

- [MDN Web Docs — JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [The Modern JavaScript Tutorial (javascript.info)](https://javascript.info/)
- [ECMAScript® Language Specification (ECMA-262)](https://tc39.es/ecma262/)
- [JSONPlaceholder (API pública para testes)](https://jsonplaceholder.typicode.com/)
