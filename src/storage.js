const STORAGE_KEY = 'conviv-datos';
const BACKUP_KEY = 'conviv-datos-respaldo';

export function validarEstado(estado) {
  if (!estado || !Array.isArray(estado.participantes) || !Array.isArray(estado.gastos)) return null;

  const idsParticipantes = estado.participantes.map((persona) => persona?.id);
  if (
    idsParticipantes.length === 0 ||
    idsParticipantes.some((id) => typeof id !== 'string' || !id) ||
    new Set(idsParticipantes).size !== idsParticipantes.length
  ) return null;

  const participantes = estado.participantes.filter(
    (persona) => persona && typeof persona.nombre === 'string' && persona.nombre.trim() !== ''
  );
  if (participantes.length !== estado.participantes.length) return null;

  const participantesValidos = new Set(idsParticipantes);
  const idsGastos = new Set();
  const gastosValidos = estado.gastos.filter((gasto) => {
    if (
      !gasto || typeof gasto.id !== 'string' || !gasto.id || idsGastos.has(gasto.id) ||
      typeof gasto.concepto !== 'string' || !gasto.concepto.trim() ||
      !Number.isSafeInteger(gasto.importeCentimos) || gasto.importeCentimos <= 0 ||
      !participantesValidos.has(gasto.pagadorId) || !Array.isArray(gasto.participantesIds) ||
      gasto.participantesIds.length === 0 ||
      new Set(gasto.participantesIds).size !== gasto.participantesIds.length ||
      !gasto.participantesIds.every((id) => participantesValidos.has(id)) ||
      !gasto.participantesIds.includes(gasto.pagadorId)
    ) return false;
    idsGastos.add(gasto.id);
    return true;
  });
  return { participantes, gastos: gastosValidos };
}

export function cargarEstado() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) return null;
    return validarEstado(JSON.parse(guardado));
  } catch {
    return null;
  }
}

export function guardarEstado(estado) {
  try {
    const anterior = localStorage.getItem(STORAGE_KEY);
    const copiaExistente = localStorage.getItem(BACKUP_KEY);
    // Conserva una única copia: la versión almacenada antes del primer guardado.
    if (anterior !== null && copiaExistente === null) {
      localStorage.setItem(BACKUP_KEY, anterior);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    return true;
  } catch {
    return false;
  }
}
