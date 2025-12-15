/* FASE 3

Questão 27 */

const config = { tema: "escuro", fonte: "Arial", tamanho: 14 };
const { tema: modo, ...opcoes } = config;
console.log(modo, opcoes.fonte);

/* RESULTADO escuro Arial */