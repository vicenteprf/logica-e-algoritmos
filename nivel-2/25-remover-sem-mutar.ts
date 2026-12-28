/*
Exercício 25: Remover item sem estragar o original

Dado um array de números e um índice, retorne um NOVO array
sem o elemento daquele índice. O array original NÃO pode mudar.

const original = [10, 20, 30, 40]

removeAtIndex(original, 1)   → [10, 30, 40]
console.log(original)        → [10, 20, 30, 40]   ← continua igual!

removeAtIndex([5, 6, 7], 0)  → [6, 7]
removeAtIndex([5, 6, 7], 2)  → [5, 6]
removeAtIndex([5, 6, 7], 9)  → [5, 6, 7]   (índice que não existe: devolve uma cópia igual)
removeAtIndex([], 0)         → []

Parte A: faça a primeira versão usando splice.
Parte B: faça a versão correta usando slice (pode usar spread).
*/

const original = [10, 20, 30, 40]

function removeAtIndexWithSplice(numbers: number[], index: number): number[] {
  numbers.splice(index, 1);

  return numbers;
}

console.log(removeAtIndexWithSplice(original, 1))
console.log(original)

const original2 = [10, 20, 30, 40]

function removeAtIndex(numbers: number[], index: number): number[] {
  const before = numbers.slice(0, index);
  const after = numbers.slice(index + 1)

  return [...before, ...after]
}

console.log(removeAtIndex(original2, 1))
console.log(removeAtIndex([5, 6, 7], 0))
console.log(removeAtIndex([5, 6, 7], 2))
console.log(removeAtIndex([5, 6, 7], 9))
console.log(removeAtIndex([], 0))
console.log(original2)


/*
Parte A: usei o splice(index, 1) para remover o elemento. Ele altera o próprio array,
e como numbers e original são o mesmo array com dois nomes, o original também foi alterado.
O splice retorna o que foi removido, por isso retornei o numbers.

Parte B: usei o slice, que não altera o original. Peguei o pedaço antes do índice (slice(0, index))
e o pedaço depois (slice(index + 1)), e juntei os dois com spread.
O elemento do índice fica de fora, e se o índice não existir o slice devolve o array completo sem precisar de if.
*/