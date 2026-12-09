/*
Exercício 18: Palíndromo com dois ponteiros

Dada uma frase, diga se ela é um palíndromo.
Considere só letras e números: ignore espaços, pontuação e maiúsculas.

"A man, a plan, a canal: Panama"  → true
"race a car"                      → false
"Arara"                           → true
" "                               → true
""                                → true
"0P"                              → false

Regra: NÃO pode usar reverse(). Compare as letras usando
um índice no começo e outro no fim da string.
*/

function palindromo(phrase: string) {
  const phraseFormat = phrase.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')

  let start = 0;
  let end = phraseFormat.length - 1;

  while (start < end) {
    if (phraseFormat[start] !== phraseFormat[end]) return false;

    start++
    end--
  }

  return true;
}

console.log(palindromo("A man, a plan, a canal: Panama"))
console.log(palindromo("race a car"))
console.log(palindromo("Arara"))
console.log(palindromo(" "))
console.log(palindromo(""))
console.log(palindromo("0P"))

/* primeiro armazenei em uma variavel a frase ja formatada, 
depois criei duas variaveis aonde uma e o primeiro indice da frase e a outra e o ultimo indice,
depois pecorri no while e fiz uma verificação, se o primeiro indice for diferente do ultimo, então já retorna false,
se for verdadeiro continua e assim vai percorrendo todos os indice da frase.
*/