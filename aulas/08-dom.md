# 🟦 JavaScript — DOM

## 🎯 Objetivo

Manipular elementos HTML utilizando JavaScript.

## 🗺️ Conteúdo

| # | Conteúdo |
|---|---|
| 1️⃣ | `document` |
| 2️⃣ | `querySelector` |
| 3️⃣ | `querySelectorAll` |
| 4️⃣ | `textContent` |
| 5️⃣ | `value` |
| 6️⃣ | `classList` |
| 7️⃣ | Criar elementos |

## Selecionar elemento

```javascript
const titulo = document.querySelector("#titulo");
```

## Alterar texto

```javascript
titulo.textContent = "Olá, JavaScript!";
```

## Alterar classe

```javascript
titulo.classList.add("destaque");
```

## Criar elemento

```javascript
const item = document.createElement("li");
item.textContent = "Novo item";

document.querySelector("#lista").append(item);
```

## 💻 Exemplo prático

Veja o código executável em [08-dom.js](../exemplos/08-dom.js) e a página de laboratório em [exemplos/index.html](../exemplos/index.html).

## 🧪 Exercício

Altere o texto de um título e adicione um novo item em uma lista.

## 🎯 Desafio

Crie dinamicamente três elementos HTML utilizando JavaScript.

---

[⬅️ Aula anterior: Objetos](07-objetos.md) | [Início](../README.md) | [Próxima aula: Eventos ➡️](09-eventos.md)
