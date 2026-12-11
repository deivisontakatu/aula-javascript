# 🟦 JavaScript — Formulários

## 🎯 Objetivo

Capturar e processar dados enviados pelo usuário.

## Exemplo

```html
<form id="formulario">
    <input id="nome" type="text">
    <button type="submit">Enviar</button>
</form>
```

## Capturando o submit

```javascript
const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome").value;

    console.log(nome);
});
```

## 💻 Exemplo prático

Veja o código executável em [10-formularios.js](../exemplos/10-formularios.js) e a página de laboratório em [exemplos/index.html](../exemplos/index.html).

## 🧪 Exercício

Crie um formulário com nome, e-mail e área de interesse.

## 🎯 Desafio

Mostre os dados enviados pelo usuário em um card na própria página.

---

[⬅️ Aula anterior: Eventos](09-eventos.md) | [Início](../README.md) | [Próxima aula: LocalStorage ➡️](11-localstorage.md)
