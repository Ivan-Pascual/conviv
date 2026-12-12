export function calcularSaldos(importeCentimos, pagadorId, repartidores) {
  if (!Number.isSafeInteger(importeCentimos) || importeCentimos <= 0) {
    throw new Error('El importe debe ser positivo y estar en céntimos.');
  }
  if (!Array.isArray(repartidores) || repartidores.length === 0) {
    throw new Error('Debe haber participantes.');
  }
  if (new Set(repartidores).size !== repartidores.length) {
    throw new Error('No puede haber participantes duplicados.');
  }
  if (!repartidores.includes(pagadorId)) {
    throw new Error('El pagador debe participar en el reparto.');
  }

  const base = Math.floor(importeCentimos / repartidores.length);
  const resto = importeCentimos % repartidores.length;
  const saldos = {};

  repartidores.forEach((personaId, indice) => {
    const parte = base + (indice < resto ? 1 : 0);
    const pagado = personaId === pagadorId ? importeCentimos : 0;
    saldos[personaId] = pagado - parte;
  });

  return saldos;
}
