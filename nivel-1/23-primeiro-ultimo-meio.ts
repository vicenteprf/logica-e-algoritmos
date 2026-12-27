/*
Exercício 23: Primeiro, último e meio

Dado um array de números, retorne um objeto com:
- first: o primeiro elemento
- last: o último elemento
- middle: o elemento do meio
  (se o array tiver tamanho par, o meio são os DOIS elementos centrais, num array)

getArrayEnds([10, 20, 30, 40, 50])  → { first: 10, last: 50, middle: 30 }
getArrayEnds([1, 2, 3, 4])          → { first: 1, last: 4, middle: [2, 3] }
getArrayEnds([7])                   → { first: 7, last: 7, middle: 7 }
getArrayEnds([])                    → null

Regra: use só índices e length. Nada de pop, shift, at, slice ou métodos de array.
*/

type ArrayEnds = {
  first: number,
  last: number,
  middle: number | number[]
}

function getArrayEnds(numbers: number[]): ArrayEnds | null {
  if (numbers.length === 0) return null;

  const first = numbers[0];
  const last = numbers[numbers.length - 1];
  const half = Math.floor(numbers.length / 2);

  const middle: number | number[] =
    numbers.length % 2 === 0
      ? [numbers[half - 1], numbers[half]]
      : numbers[half]


  return {
    first,
    last,
    middle
  }
}

console.log(getArrayEnds([10, 20, 30, 40, 50]));
console.log(getArrayEnds([1, 2, 3, 4]));
console.log(getArrayEnds([7]));
console.log(getArrayEnds([]));
console.log(getArrayEnds([5, 9]));

/*
Criei um tipo chamado ArrayEnds com três propriedades: first e last, que são números,
e middle, que pode ser um número ou um array de números (number | number[]),
porque quando o array tem tamanho par o meio são dois elementos.
Depois criei a função getArrayEnds, que recebe um array de números.
A primeira validação é para saber se o array está vazio: se estiver, retorna null, senão a função continua.
Criei a variável first, que recebe o elemento que está no índice 0 (o primeiro elemento do array).
Criei a variável last, que recebe o elemento que está no índice length - 1,
porque os índices começam em 0, então o último índice é sempre o tamanho menos um.
Criei a variável half, que é a metade do tamanho do array arredondada para baixo (Math.floor),
e usei esse número como índice para achar o meio.
Se o tamanho for ímpar, o half já cai exatamente no elemento do meio.
Se o tamanho for par, o half cai no segundo elemento central, então peguei também o half - 1.
No final, a função retorna um objeto com first, last e middle.
*/