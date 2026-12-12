import { useEffect, useState } from 'react';
import { convertirImporteACentimos } from './importe.js';
import { crearIdGasto } from './ids.js';
import React from 'react';

export default function FormularioGasto({ participantes, onAddExpense }) {
  const firmaParticipantes = JSON.stringify(participantes.map((persona) => persona.id));
  const [concepto, setConcepto] = useState('');
  const [importe, setImporte] = useState('');
  const [pagadorId, setPagadorId] = useState(participantes[0]?.id ?? '');
  const [participantesIds, setParticipantesIds] = useState(() => participantes.map((persona) => persona.id));
  const [error, setError] = useState('');

  // Reinicia la selección cuando cambia la lista de participantes.
  useEffect(() => {
    const ids = JSON.parse(firmaParticipantes);
    setParticipantesIds(ids);
    setPagadorId(ids[0] ?? '');
  }, [firmaParticipantes]);

  const pagadorNoParticipa = Boolean(pagadorId) && !participantesIds.includes(pagadorId);

  function alternarParticipante(id) {
    setParticipantesIds((actuales) =>
      actuales.includes(id) ? actuales.filter((personaId) => personaId !== id) : [...actuales, id]
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      if (!concepto.trim()) throw new Error('Escribe el concepto del gasto.');
      if (participantesIds.length === 0) throw new Error('Selecciona al menos un participante.');
      if (!participantesIds.includes(pagadorId)) {
        throw new Error('El pagador también debe participar en el reparto.');
      }
      const importeCentimos = convertirImporteACentimos(importe);
      const gasto = {
        id: crearIdGasto(),
        concepto: concepto.trim(),
        importeCentimos,
        pagadorId,
        participantesIds: participantes.filter((persona) => participantesIds.includes(persona.id)).map((persona) => persona.id)
      };
      onAddExpense(gasto);
      setConcepto('');
      setImporte('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="formulario-gasto">
      <h2>Registrar gasto</h2>
      <div className="campo">
        <label htmlFor="concepto">Concepto</label>
        <input id="concepto" type="text" value={concepto} onChange={(event) => setConcepto(event.target.value)} placeholder="Ej. Compra del supermercado" />
      </div>
      <div className="campo">
        <label htmlFor="importe">Importe (€)</label>
        <input id="importe" type="text" inputMode="decimal" value={importe} onChange={(event) => setImporte(event.target.value)} placeholder="Ej. 30,50" />
      </div>
      <div className="campo">
        <label htmlFor="pagador">¿Quién ha pagado?</label>
        <select id="pagador" value={pagadorId} onChange={(event) => setPagadorId(event.target.value)}>
          {participantes.map((persona) => <option key={persona.id} value={persona.id}>{persona.nombre}</option>)}
        </select>
      </div>
      <fieldset>
        <legend>¿Entre quiénes se reparte?</legend>
        <div className="checks">
          {participantes.map((persona) => (
            <label key={persona.id} className="check-persona">
              <input type="checkbox" checked={participantesIds.includes(persona.id)} onChange={() => alternarParticipante(persona.id)} />
              {persona.nombre}
            </label>
          ))}
        </div>
      </fieldset>
      {pagadorNoParticipa && <p role="status" className="aviso">El pagador debe estar incluido entre los participantes del reparto.</p>}
      {error && <p role="alert" className="error">{error}</p>}
      <button type="submit" disabled={participantes.length === 0}>Añadir gasto <span aria-hidden="true">↗</span></button>
    </form>
  );
}
