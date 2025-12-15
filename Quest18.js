/* FASE 2

Questão 18 */

/*
FORMA ORIGINAL */

const lista = [4, 8, 12, 16];
const r = lista.splice(1, 2);
console.log(lista, r)

/* RESULTADO [ 4, 16 ] [ 8, 12 ] */

/* primeira forma modificada 
utilizando slice()*/

/*codiigo com o slice()

const lista = [4, 8, 12, 16];
const r = lista.slice(1, 3);
console.log(lista, r);

 RESULTADO [ 4, 8, 12, 16 ] [ 8, 12 ] */



/* segunda forma modificada 

criar uma cópia do array original

const lista = [4, 8, 12, 16];
const copia = [...lista];
const r = copia.splice(1, 2);
console.log(lista, r);

 RESULTADO [ 4, 8, 12, 16 ] [ 8, 12 ] */



