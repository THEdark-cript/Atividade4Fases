/* FASE 4

Questão 31 */

const obj = {
 id: 1,
 dados: {
 nome: "Ana",
 preferencias: {
 tema: "escuro",
 fonte: "Sans"
 }
 }
};
const { dados: { preferencias: { tema }, ...resto } } = obj;
console.log(tema, resto)

/* RESULTADO escuro { nome: 'Ana' } */