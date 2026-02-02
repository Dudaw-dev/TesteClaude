const calculadora = require('./src/calculadora');

console.log('=== Calculadora - Demonstração ===\n');

// Soma
console.log('Soma: 10 + 5 =', calculadora.soma(10, 5));

// Subtração
console.log('Subtração: 10 - 5 =', calculadora.subtracao(10, 5));

// Multiplicação
console.log('Multiplicação: 10 * 5 =', calculadora.multiplicacao(10, 5));

// Divisão
console.log('Divisão: 10 / 5 =', calculadora.divisao(10, 5));

// Potência
console.log('Potência: 2^3 =', calculadora.potencia(2, 3));

// Raiz Quadrada
console.log('Raiz Quadrada: √16 =', calculadora.raizQuadrada(16));

// Módulo
console.log('Módulo: 10 % 3 =', calculadora.modulo(10, 3));

console.log('\n=================================');
