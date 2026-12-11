# 🟨 JavaScript — Objetos

## 🎯 Objetivo

Representar entidades utilizando propriedades e métodos.

## 🗺️ Conteúdo

| # | Conteúdo |
|---|---|
| 1️⃣ | Criando objetos |
| 2️⃣ | Propriedades |
| 3️⃣ | Acesso |
| 4️⃣ | Métodos |
| 5️⃣ | `this` |

## Exemplo

```javascript
const estudante = {
    nome: "Carlos",
    idade: 20,
    area: "Desenvolvimento de Software"
};
```

## Acesso

```javascript
console.log(estudante.nome);
console.log(estudante.area);
```

## Métodos

```javascript
const estudante = {
    nome: "Carlos",

    apresentar() {
        console.log(`Meu nome é ${this.nome}`);
    }
};
```

## 💻 Exemplo prático

Veja o código executável em [07-objetos.js](../exemplos/07-objetos.js).

## 🧪 Exercício

Crie um objeto representando um produto com nome, preço e quantidade.

## 🎯 Desafio

Adicione um método que calcule o valor total do produto.

---

[⬅️ Aula anterior: Arrays](06-arrays.md) | [Início](../README.md) | [Próxima aula: DOM ➡️](08-dom.md)
