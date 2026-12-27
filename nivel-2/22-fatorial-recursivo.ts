/*
Exercício 22: Fatorial com recursão

O fatorial de um número n (escrito n!) é a multiplicação
de todos os números inteiros de 1 até n.

5! = 5 × 4 × 3 × 2 × 1 = 120

Por definição, 0! = 1.

fatorial(5)   → 120
fatorial(1)   → 1
fatorial(0)   → 1
fatorial(3)   → 6
fatorial(10)  → 3628800
fatorial(-3)  → null   (não existe fatorial de número negativo)

Regra: NÃO pode usar for, while nem nenhum método de array.
A função tem que chamar ela mesma.
*/

function factorialRecursive(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error('O fatorial exige um número inteiro não negativo');
  }

  if (n === 0 || n === 1) return 1;

  return n * factorialRecursive(n - 1)
}

function safeFactorial(n: number): number | string {
  try {
    return factorialRecursive(n);
  } catch (e) {
    return e instanceof Error ? e.message : 'Erro desconhecido';
  }
}

console.log(safeFactorial(5))
console.log(safeFactorial(1))
console.log(safeFactorial(0))
console.log(safeFactorial(3))
console.log(safeFactorial(10))
console.log(safeFactorial(-3))

/*
Criei a primeira função (factorialRecursive) para fazer o cálculo do fatorial.
Antes de calcular, o número passa por uma validação: se ele for menor que zero ou não for inteiro,
a função lança um erro com throw, porque não existe fatorial de número negativo nem de número quebrado.
Escolhi lançar o erro em vez de retornar uma mensagem porque, se a função retornasse string,
o tipo dela seria number | string e eu precisaria usar "as number" na multiplicação.
Com o throw, a função sempre retorna number.
Depois fiz o caso base: se o número for 0 ou 1, a função retorna 1, e é isso que faz a recursão parar.
Se não for o caso base, a função retorna o número multiplicado pela chamada dela mesma com n - 1,
assim o número vai diminuindo a cada chamada até chegar no caso base.
Criei a segunda função (safeFactorial) para tratar o erro da primeira.
No try, ela tenta calcular e retorna o resultado. Se a primeira função lançar o erro,
o catch captura e retorna a mensagem do erro, assim o programa não para e os próximos testes continuam rodando.
*/