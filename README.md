# Calculadora

Calculadora com funções matemáticas básicas em JavaScript.

## Funções Disponíveis

- `soma(a, b)` - Soma dois números
- `subtracao(a, b)` - Subtrai b de a
- `multiplicacao(a, b)` - Multiplica dois números
- `divisao(a, b)` - Divide a por b
- `potencia(base, expoente)` - Calcula a potência
- `raizQuadrada(numero)` - Calcula a raiz quadrada
- `modulo(a, b)` - Retorna o resto da divisão

## Como Usar

```javascript
const calculadora = require('./src/calculadora');

calculadora.soma(10, 5);        // 15
calculadora.subtracao(10, 5);   // 5
calculadora.multiplicacao(10, 5); // 50
calculadora.divisao(10, 5);     // 2
calculadora.potencia(2, 3);     // 8
calculadora.raizQuadrada(16);   // 4
calculadora.modulo(10, 3);      // 1
```

## Executar

```bash
npm start
```

## Testes

```bash
npm test
```
