/*
Exercício 19: Inverter string sem reverse()

Dada uma palavra, retorne ela invertida.
Não pode usar reverse() nem split().

"casa"   → "asac"
"Vicente" → "etneciV"
"a"      → "a"
""       → ""
*/

function reverseWord(word: string) {
  let wordReverse: string = '';

  for (let i = word.length - 1; i >= 0; i--) {
    wordReverse += word[i];
  }

  return wordReverse;
}

console.log(reverseWord('casa'));
console.log(reverseWord('Vicente'));
console.log(reverseWord('a'));
console.log(reverseWord(''));


/* 
primeiro eu criei uma variavel vazia com o nome (wordReverse) depois percorri as palavras com for,
começando pelo o ultimo indice e finalizando no primeiro, sempre que a condição do loop for verdadeira,
e adicionado a letra dentro da variavel vazia, e quando termina o loop ele retorna a frase. 
*/