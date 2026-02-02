const calculadora = require('./src/calculadora');

let testsPassed = 0;
let testsFailed = 0;

function test(descricao, resultado, esperado) {
  if (resultado === esperado) {
    console.log(`✓ ${descricao}`);
    testsPassed++;
  } else {
    console.log(`✗ ${descricao} - Esperado: ${esperado}, Recebido: ${resultado}`);
    testsFailed++;
  }
}

function testError(descricao, fn) {
  try {
    fn();
    console.log(`✗ ${descricao} - Deveria ter lançado erro`);
    testsFailed++;
  } catch (e) {
    console.log(`✓ ${descricao}`);
    testsPassed++;
  }
}

console.log('=== Testes da Calculadora ===\n');

// Testes de Soma
test('Soma de 2 + 3', calculadora.soma(2, 3), 5);
test('Soma de -1 + 1', calculadora.soma(-1, 1), 0);
test('Soma de 0 + 0', calculadora.soma(0, 0), 0);

// Testes de Subtração
test('Subtração de 5 - 3', calculadora.subtracao(5, 3), 2);
test('Subtração de 3 - 5', calculadora.subtracao(3, 5), -2);

// Testes de Multiplicação
test('Multiplicação de 4 * 3', calculadora.multiplicacao(4, 3), 12);
test('Multiplicação de 5 * 0', calculadora.multiplicacao(5, 0), 0);
test('Multiplicação de -2 * 3', calculadora.multiplicacao(-2, 3), -6);

// Testes de Divisão
test('Divisão de 10 / 2', calculadora.divisao(10, 2), 5);
test('Divisão de 7 / 2', calculadora.divisao(7, 2), 3.5);
testError('Divisão por zero', () => calculadora.divisao(10, 0));

// Testes de Potência
test('Potência de 2^3', calculadora.potencia(2, 3), 8);
test('Potência de 5^0', calculadora.potencia(5, 0), 1);

// Testes de Raiz Quadrada
test('Raiz quadrada de 9', calculadora.raizQuadrada(9), 3);
test('Raiz quadrada de 0', calculadora.raizQuadrada(0), 0);
testError('Raiz quadrada de número negativo', () => calculadora.raizQuadrada(-4));

// Testes de Módulo
test('Módulo de 10 % 3', calculadora.modulo(10, 3), 1);
test('Módulo de 9 % 3', calculadora.modulo(9, 3), 0);

console.log('\n=============================');
console.log(`Total: ${testsPassed} passou, ${testsFailed} falhou`);
