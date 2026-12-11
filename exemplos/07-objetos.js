console.log("=== 07 — Objetos ===");

const estudante = {
    nome: "Carlos",
    idade: 20,
    area: "Desenvolvimento de Software",

    apresentar() {
        console.log(`Meu nome é ${this.nome} e estudo ${this.area}.`);
    }
};

console.log(estudante.nome);
console.log(estudante.area);

estudante.apresentar();
