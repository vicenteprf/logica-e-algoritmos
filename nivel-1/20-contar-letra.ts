/*
Exercício 20: Contar quantas vezes uma letra aparece

Dada uma palavra e uma letra, retorne quantas vezes
essa letra aparece na palavra.
Maiúsculas e minúsculas contam como a mesma letra.

contarLetra("banana", "a")     → 3
contarLetra("Arara", "a")      → 3
contarLetra("Vicente", "e")    → 2
contarLetra("casa", "x")       → 0
contarLetra("", "a")           → 0
*/

function countLetterOccurrences(word: string, letter: string): number {
  let letterCount = 0
  const letters = word.toLowerCase().split('')
  const formatLetter = letter.toLowerCase()

  for (let i = 0; i < letters.length; i++) {
    if (letters[i] === formatLetter) letterCount += 1
  }

  return letterCount;
}

console.log(countLetterOccurrences('banana', 'a'))
console.log(countLetterOccurrences('Arara', 'a'))
console.log(countLetterOccurrences('Vicente', 'e'))
console.log(countLetterOccurrences('casa', 'x'))
console.log(countLetterOccurrences('', 'a'))


/*
Criei uma variável (letterCount) para armazenar quantas vezes a letra aparece na palavra.
Depois criei outra variável (letters) para formatar a palavra para minúscula e separar por letra.
Criei outra variável (formatLetter) para deixar a letra em minúscula também,
porque se a letra viesse maiúscula ("A") ela nunca seria igual às letras da palavra formatada.
Usei o loop para percorrer cada índice da palavra formatada e, dentro do loop, fiz uma condição:
se a letra do índice for igual à letra que a função recebeu, soma mais um no letterCount.
No final, retornei o letterCount.
*/