/* FASE 2

Questão 19 */

const pessoas = [
  { nome: 'Ana', cidade: 'SP' },
  { nome: 'Lucas', cidade: 'RJ' },
  { nome: 'Bruna', cidade: 'SP' },
  { nome: 'Caio', cidade: 'MG' }
];

const agrupado = pessoas.reduce((acc, pessoa) => {
  if (!acc[pessoa.cidade]) {
    acc[pessoa.cidade] = [];
  }
  acc[pessoa.cidade].push(pessoa);
  return acc;
}, {});

console.log(agrupado);

/* RESULTADO
{
  SP: [ { nome: 'Ana', cidade: 'SP' }, { nome: 'Bruna', cidade: 'SP' } ],
  RJ: [ { nome: 'Lucas', cidade: 'RJ' } ],
  MG: [ { nome: 'Caio', cidade: 'MG' } ]
}*/
