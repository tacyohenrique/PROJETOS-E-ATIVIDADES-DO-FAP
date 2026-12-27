const test = require('node:test');
const assert = require('node:assert');
const { conferirEntrada } = require('./regras.js');

const certo = { apelido: '', codigo: '' };

test('aceita maiúscula e espaço em volta', () => {
  for (const apelido of ['visitante', 'Visitante', 'VISITANTE', 'visitante ', ' Visitante ']) {
    assert.deepEqual(conferirEntrada(apelido, '2026'), certo, apelido);
  }
  assert.deepEqual(conferirEntrada('visitante', ' 2026 '), certo);
});

test('diz qual campo está vazio', () => {
  assert.deepEqual(conferirEntrada('', '2026'), { apelido: 'Escreva o apelido.', codigo: '' });
  assert.deepEqual(conferirEntrada('visitante', '  '), { apelido: '', codigo: 'Escreva o código.' });
});

test('diz qual campo está errado e o valor esperado', () => {
  assert.deepEqual(conferirEntrada('visita', '2026'), { apelido: 'O apelido de teste é visitante.', codigo: '' });
  assert.deepEqual(conferirEntrada('visitante', '2025'), { apelido: '', codigo: 'O código de teste é 2026.' });
});

test('mostra os dois erros de uma vez', () => {
  const erros = conferirEntrada('', '1');
  assert.ok(erros.apelido && erros.codigo);
});
