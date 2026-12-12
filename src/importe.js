export function convertirImporteACentimos(texto) {
  if (typeof texto !== 'string') {
    throw new Error('Introduce un importe válido.');
  }

  const coincidencia = texto.trim().match(/^(\d+)(?:[,.](\d{1,2}))?$/);
  if (!coincidencia) {
    throw new Error('Usa un importe válido, por ejemplo 30, 30,5 o 30,00.');
  }

  const euros = Number(coincidencia[1]);
  const decimales = (coincidencia[2] ?? '').padEnd(2, '0');
  const centimos = euros * 100 + Number(decimales || 0);

  if (!Number.isSafeInteger(centimos) || centimos <= 0) {
    throw new Error('El importe debe ser mayor que cero y estar dentro del rango permitido.');
  }
  return centimos;
}
