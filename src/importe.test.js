import test from 'node:test';
import assert from 'node:assert/strict';
import { convertirImporteACentimos } from './importe.js';

test('convierte euros enteros', () => assert.equal(convertirImporteACentimos('30'), 3000));
test('convierte coma decimal', () => assert.equal(convertirImporteACentimos('30,5'), 3050));
test('convierte punto decimal', () => assert.equal(convertirImporteACentimos('30.50'), 3050));
test('acepta un decimal y completa los céntimos', () => assert.equal(convertirImporteACentimos('7,2'), 720));
test('acepta espacios exteriores', () => assert.equal(convertirImporteACentimos(' 12,34 '), 1234));
test('rechaza más de dos decimales', () => assert.throws(() => convertirImporteACentimos('2,345')));
test('rechaza texto y separadores incorrectos', () => assert.throws(() => convertirImporteACentimos('hola')));
test('rechaza cero y valores negativos', () => { assert.throws(() => convertirImporteACentimos('0')); assert.throws(() => convertirImporteACentimos('-1')); });
test('rechaza valores no seguros', () => assert.throws(() => convertirImporteACentimos('90071992547410')));
test('rechaza valores que no son texto', () => assert.throws(() => convertirImporteACentimos(30)));
