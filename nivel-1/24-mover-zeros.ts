/*
Exercício 24: Mover zeros para o final

Dado um array de números, mova todos os zeros para o final,
mantendo a ordem dos outros números.

moveZeros([0, 1, 0, 3, 12])    → [1, 3, 12, 0, 0]
moveZeros([4, 2, 0, 0, 7])     → [4, 2, 7, 0, 0]
moveZeros([0, 0, 0])           → [0, 0, 0]
moveZeros([5, 8, 1])           → [5, 8, 1]
moveZeros([])                  → []

Regra: use só for/while, índices e length.
Nada de filter, sort, splice, concat ou spread.
Pode usar push.
*/

function moveZeros(numbers: number[]): number[] {
  let zeroCount: number = 0
  const result: number[] = []

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 0) {
      zeroCount++
    } else {
      result.push(numbers[i])
    }
  }

  for (let j = 0; j < zeroCount; j++) {
    result.push(0)
  }

  return result;
}

console.log(moveZeros([0, 1, 0, 3, 12]))
console.log(moveZeros([4, 2, 0, 0, 7]))
console.log(moveZeros([0, 0, 0]))
console.log(moveZeros([5, 8, 1]))
console.log(moveZeros([]))


/*
Criei uma variável (zeroCount) para contar quantos zeros aparecem no array.
Depois criei outra variável (result), que é o array onde vou montar o resultado.
Usei o primeiro for para percorrer cada índice do array que a função recebeu e, dentro do loop, fiz uma condição:
se o número do índice for igual a zero, soma mais um no zeroCount.
Se não for zero, adiciono o número no result com push, assim os outros números ficam na mesma ordem.
Depois usei o segundo for para dar uma volta para cada zero que contei, e em cada volta adiciono um 0 no final do result.
No final, retornei o result.
*/