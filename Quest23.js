/* FASE 3

Questão 23 */

const pessoa = { nome: "Lucas", endereco: { cidade: "RJ", cep: "12345" } };
const { endereco: { cidade } } = pessoa;
console.log(cidade);

/* RESULTADO RJ */