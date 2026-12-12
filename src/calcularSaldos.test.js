import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularSaldos } from './calcularSaldos.js';

test('reparte 30 euros entre tres con el pagador incluido', () => {
  assert.deepEqual(calcularSaldos(3000, 'alex', ['alex', 'laura', 'dani']), { alex: 2000, laura: -1000, dani: -1000 });
});
test('el pagador recibe el saldo a favor correcto', () => {
  const saldos = calcularSaldos(2400, 'laura', ['alex', 'laura', 'dani']);
  assert.equal(saldos.laura, 1600);
});
test('reparte un importe entre dos personas', () => {
  assert.deepEqual(calcularSaldos(1000, 'alex', ['alex', 'dani']), { alex: 500, dani: -500 });
});
test('el total de saldos siempre suma cero', () => {
  const saldos = calcularSaldos(1999, 'a', ['a', 'b', 'c', 'd']);
  assert.equal(Object.values(saldos).reduce((a, b) => a + b, 0), 0);
});
test('rechaza importes no enteros o no seguros', () => {
  assert.throws(() => calcularSaldos(10.5, 'a', ['a']));
  assert.throws(() => calcularSaldos(Number.MAX_SAFE_INTEGER + 1, 'a', ['a']));
});
test('rechaza importe cero o negativo', () => {
  assert.throws(() => calcularSaldos(0, 'a', ['a']));
  assert.throws(() => calcularSaldos(-100, 'a', ['a']));
});
test('rechaza una lista vacía', () => {
  assert.throws(() => calcularSaldos(100, 'a', []));
});
test('rechaza participantes duplicados', () => {
  assert.throws(() => calcularSaldos(100, 'a', ['a', 'a']));
});
test('rechaza si el pagador no participa', () => {
  assert.throws(() => calcularSaldos(100, 'b', ['a', 'c']), /pagador/);
});
test('asigna el céntimo sobrante a la primera persona de la lista', () => {
  assert.deepEqual(calcularSaldos(1000, 'laura', ['alex', 'laura', 'dani']), { alex: -334, laura: 667, dani: -333 });
});
