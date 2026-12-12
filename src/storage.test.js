import test from 'node:test';
import assert from 'node:assert/strict';
import { validarEstado } from './storage.js';

const participantes = [
  { id: 'alex', nombre: 'Alex' },
  { id: 'laura', nombre: 'Laura' },
  { id: 'dani', nombre: 'Dani' }
];
const gastoValido = {
  id: 'gasto-1', concepto: 'Compra supermercado', importeCentimos: 3000,
  pagadorId: 'alex', participantesIds: ['alex', 'laura', 'dani']
};

test('conserva un gasto válido', () => {
  const resultado = validarEstado({ participantes, gastos: [gastoValido] });
  assert.deepEqual(resultado.gastos, [gastoValido]);
});
test('descarta un gasto cuyo pagador ya no existe', () => {
  const resultado = validarEstado({ participantes, gastos: [gastoValido, { ...gastoValido, id: 'gasto-2', pagadorId: 'marta' }] });
  assert.deepEqual(resultado.gastos, [gastoValido]);
});
test('devuelve null si la lista de participantes está rota', () => {
  const resultado = validarEstado({ participantes: [{ id: 'alex', nombre: 'Alex' }, { id: 'alex', nombre: 'Laura' }], gastos: [gastoValido] });
  assert.equal(resultado, null);
});
test('descarta un gasto con reparto vacío', () => {
  const resultado = validarEstado({ participantes, gastos: [{ ...gastoValido, participantesIds: [] }] });
  assert.deepEqual(resultado.gastos, []);
});
