# 🟦 JavaScript — Eventos

## 🎯 Objetivo

Responder às ações realizadas pelo usuário.

## 🗺️ Conteúdo

| # | Evento |
|---|---|
| 1️⃣ | `click` |
| 2️⃣ | `input` |
| 3️⃣ | `change` |
| 4️⃣ | `submit` |
| 5️⃣ | `keydown` |
| 6️⃣ | `mouseover` |

## click

```javascript
const botao = document.querySelector("#botao");

botao.addEventListener("click", () => {
    console.log("Botão clicado!");
});
```

## input

```javascript
const campo = document.querySelector("#nome");

campo.addEventListener("input", () => {
    console.log(campo.value);
});
```

## 💻 Exemplo prático

Veja o código executável em [09-eventos.js](../exemplos/09-eventos.js) e a página de laboratório em [exemplos/index.html](../exemplos/index.html).

## 🧪 Exercício

Crie um botão que altere uma mensagem na tela.

## 🎯 Desafio

Crie um botão que alterne uma classe CSS utilizando `classList.toggle()`.

---

[⬅️ Aula anterior: DOM](08-dom.md) | [Início](../README.md) | [Próxima aula: Formulários ➡️](10-formularios.md)
