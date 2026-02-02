/**
 * Módulo Calculadora
 * Funções matemáticas básicas
 */

function soma(a, b) {
  return a + b;
}

function subtracao(a, b) {
  return a - b;
}

function multiplicacao(a, b) {
  return a * b;
}

function divisao(a, b) {
  if (b === 0) {
    throw new Error("Não é possível dividir por zero");
  }
  return a / b;
}

function potencia(base, expoente) {
  return Math.pow(base, expoente);
}

function raizQuadrada(numero) {
  if (numero < 0) {
    throw new Error("Não é possível calcular raiz quadrada de número negativo");
  }
  return Math.sqrt(numero);
}

function modulo(a, b) {
  return a % b;
}

module.exports = {
  soma,
  subtracao,
  multiplicacao,
  divisao,
  potencia,
  raizQuadrada,
  modulo
};
