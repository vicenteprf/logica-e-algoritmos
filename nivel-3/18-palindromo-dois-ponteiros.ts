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

/* Primeiro armazenei em uma variável a frase já formatada (tudo minúsculo, sem acento e só com letras e números).
Depois criei duas variáveis: uma é o primeiro índice da frase (start) e a outra é o último índice (end).
Depois percorri a frase no while e fiz uma verificação: se a letra na posição start for diferente da letra na posição end, já retorna false.
Se forem iguais, start avança uma posição e end volta uma posição, e assim os dois vão se aproximando do meio da frase.
Se todas as letras comparadas forem iguais, a função retorna true.
*/