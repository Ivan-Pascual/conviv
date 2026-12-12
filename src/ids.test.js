import test from 'node:test';
import assert from 'node:assert/strict';
import { crearIdGasto } from './ids.js';

test('genera un identificador UUID mediante la API proporcionada', () => {
  const id = crearIdGasto({ randomUUID: () => 'uuid-de-prueba' });
  assert.equal(id, 'uuid-de-prueba');
});
test('rechaza un entorno sin randomUUID', () => {
  assert.throws(() => crearIdGasto({}), /no permite generar un identificador seguro/);
});
