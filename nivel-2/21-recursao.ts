/*
Exercício 21: Contar letra com recursão

Mesmo problema do exercício 20: dada uma palavra e uma letra,
retorne quantas vezes essa letra aparece na palavra.
Maiúsculas e minúsculas contam como a mesma letra.

contarLetra("banana", "a")     → 3
contarLetra("Arara", "a")      → 3
contarLetra("Vicente", "e")    → 2
contarLetra("casa", "x")       → 0
contarLetra("", "a")           → 0

Regra: NÃO pode usar for, while, forEach, filter, reduce nem split.
A função tem que chamar ela mesma.
*/

function countLetterOccurrencesRecursive(phrase: string, letter: string): number {
  const formatPhrase = phrase.toLocaleLowerCase();
  const formatLetter = letter.toLocaleLowerCase();
  const rest = formatPhrase.slice(1)

  if (formatPhrase.length === 0) return 0;

  const isMatch = formatPhrase[0] === formatLetter ? 1 : 0

  return isMatch + countLetterOccurrencesRecursive(rest, formatLetter);
}


console.log(countLetterOccurrencesRecursive('banana', 'a'));
console.log(countLetterOccurrencesRecursive('Arara', 'a'));
console.log(countLetterOccurrencesRecursive('Vicente', 'e'));
console.log(countLetterOccurrencesRecursive('casa', 'x'));
console.log(countLetterOccurrencesRecursive('', 'a'));


/*
Criei uma variável (formatPhrase) para deixar a frase em minúscula, criei outra variável (formatLetter)
para deixar a letra em minúscula também, porque se a letra viesse maiúscula ("A") ela nunca seria igual
às letras da frase formatada, depois criei outra variável (rest) para guardar a frase sem a primeira letra,
usando o slice(1), fiz o caso base: se a frase estiver vazia, a função retorna 0, porque não tem mais letra para contar,
É o caso base que faz a função parar, sem ele ela chamaria ela mesma para sempre.
Criei outra variável (isMatch) que guarda 1 se a primeira letra for igual à letra que a função recebeu, e 0 se não for.
No final, retornei o isMatch mais a chamada da própria função com o rest, assim a frase vai ficando uma letra menor
a cada chamada até ficar vazia.
Quando chega no caso base, cada chamada soma o seu valor com o que recebeu e devolve para a anterior, formando o total.
*/