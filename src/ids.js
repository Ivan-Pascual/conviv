export function crearIdGasto(cryptoApi = globalThis.crypto) {
  if (!cryptoApi || typeof cryptoApi.randomUUID !== 'function') {
    throw new Error('Este navegador no permite generar un identificador seguro.');
  }
  return cryptoApi.randomUUID();
}
