/* FASE 2 

Questão 17 */


const arr = [10, 15, 22, 34, 45, 60];

let soma = 0;

for (let i = 0; i < arr.length; i++) {
  const n = arr[i];

  
  if (n % 3 === 0) {
    const metade = n / 2; 
    soma += metade;       
  }
}

console.log(soma);

/* RESULTADO 60 */