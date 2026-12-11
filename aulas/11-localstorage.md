# 🟪 JavaScript — LocalStorage

## 🎯 Objetivo

Armazenar informações no navegador.

## Salvar

```javascript
localStorage.setItem("nome", "Carlos");
```

## Recuperar

```javascript
const nome = localStorage.getItem("nome");
console.log(nome);
```

## Remover

```javascript
localStorage.removeItem("nome");
```

## Objetos

```javascript
const aluno = {
    nome: "Carlos",
    idade: 20
};

localStorage.setItem(
    "aluno",
    JSON.stringify(aluno)
);
```

Recuperação:

```javascript
const alunoSalvo = JSON.parse(
    localStorage.getItem("aluno")
);
```

## 💻 Exemplo prático

Veja o código executável em [11-localstorage.js](../exemplos/11-localstorage.js).

## 🧪 Exercício

Salve o nome de um usuário no `localStorage` e exiba-o ao recarregar a página.

## 🎯 Desafio

Crie uma lista de tarefas persistente.

---

[⬅️ Aula anterior: Formulários](10-formularios.md) | [Início](../README.md) | [Próxima aula: Fetch e APIs ➡️](12-fetch-e-apis.md)
