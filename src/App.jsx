import { useEffect, useMemo, useState } from 'react';
import FormularioGasto from './FormularioGasto.jsx';
import { calcularSaldos } from './calcularSaldos.js';
import { cargarEstado, guardarEstado } from './storage.js';
import React from 'react';

const PARTICIPANTES_INICIALES = [
  { id: 'alex', nombre: 'Alex' },
  { id: 'laura', nombre: 'Laura' },
  { id: 'dani', nombre: 'Dani' }
];

const ESTADO_INICIAL = {
  participantes: PARTICIPANTES_INICIALES,
  gastos: []
};

const formatoEuro = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR'
});

function App() {
  const [estado, setEstado] = useState(() => cargarEstado() ?? ESTADO_INICIAL);
  const [persistir, setPersistir] = useState(false);
  const [errorAlGuardar, setErrorAlGuardar] = useState(false);

  useEffect(() => {
    if (!persistir) return;
    setErrorAlGuardar(!guardarEstado(estado));
  }, [estado, persistir]);

  function anadirGasto(gasto) {
    setEstado((actual) => ({
      ...actual,
      gastos: [...actual.gastos, gasto]
    }));
    setPersistir(true);
  }

  const saldos = useMemo(() => {
    const resultado = Object.fromEntries(
      estado.participantes.map((persona) => [persona.id, 0])
    );

    for (const gasto of estado.gastos) {
      const saldosGasto = calcularSaldos(
        gasto.importeCentimos,
        gasto.pagadorId,
        gasto.participantesIds
      );

      for (const persona of estado.participantes) {
        resultado[persona.id] += saldosGasto[persona.id] ?? 0;
      }
    }

    return resultado;
  }, [estado]);

  return (
    <main className="contenedor">
      <header className="cabecera">
        <div className="marca">
          <span className="marca-icono">c.</span>
          <span>CONVIV</span>
        </div>
      </header>

      <section className="intro">
        <p className="sobrelinea">LA CUENTA DEL PISO, EN ORDEN</p>
        <h1>
          Compartir piso.<br />
          <em>Sin cuentas pendientes.</em>
        </h1>
        <p className="bajada">
          Registra un gasto, reparte el importe y consulta cómo quedan las cuentas
          entre convivientes.
        </p>
      </section>

      {errorAlGuardar && (
        <p role="alert" className="error aviso-guardado">
          No se han podido guardar los cambios en este dispositivo.
        </p>
      )}

      <div className="paneles">
        <section className="panel panel-formulario">
          <FormularioGasto
            participantes={estado.participantes}
            onAddExpense={anadirGasto}
          />
        </section>

        <section className="panel panel-saldos">
          <div className="titulo-seccion">
            <div>
              <p className="sobrelinea">RESUMEN DEL PISO</p>
              <h2>Saldo de cada conviviente</h2>
            </div>
            <span className="contador">
              {estado.participantes.length} personas
            </span>
          </div>

          <div className="lista-saldos">
            {estado.participantes.map((persona) => {
              const saldo = saldos[persona.id];

              return (
                <article key={persona.id} className="saldo-persona">
                  <div className="persona-info">
                    <strong>{persona.nombre}</strong>
                    <small>
                      {saldo > 0
                        ? 'Tiene que recibir'
                        : saldo < 0
                          ? 'Tiene que pagar'
                          : 'Está al día'}
                    </small>
                  </div>
                  <strong
                    className={`cantidad ${
                      saldo > 0 ? 'positivo' : saldo < 0 ? 'negativo' : 'neutro'
                    }`}
                  >
                    {formatoEuro.format(saldo / 100)}
                  </strong>
                </article>
              );
            })}
          </div>

          <div className="nota-saldos">
            Los saldos positivos indican dinero a recibir. Los negativos, dinero
            pendiente de pagar.
          </div>
        </section>
      </div>

      <section className="panel historial">
        <div className="titulo-seccion">
          <div>
            <p className="sobrelinea">MOVIMIENTOS</p>
            <h2>Gastos registrados</h2>
          </div>
          <span className="contador">
            {estado.gastos.length}{' '}
            {estado.gastos.length === 1 ? 'gasto' : 'gastos'}
          </span>
        </div>

        {estado.gastos.length === 0 ? (
          <div className="vacio">
            <span className="vacio-icono">＋</span>
            <p>Aún no hay gastos.</p>
            <small>El primer gasto que registres aparecerá aquí.</small>
          </div>
        ) : (
          <ul className="lista-gastos">
            {estado.gastos.map((gasto) => {
              const pagador = estado.participantes.find(
                (persona) => persona.id === gasto.pagadorId
              );

              return (
                <li key={gasto.id}>
                  <div>
                    <strong>{gasto.concepto}</strong>
                    <small>
                      Pagado por {pagador?.nombre ?? 'Desconocido'} · Se reparte
                      entre {gasto.participantesIds.length}
                    </small>
                  </div>
                  <strong>
                    {formatoEuro.format(gasto.importeCentimos / 100)}
                  </strong>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <footer>
        <span>CONVIV</span>
        <span>Un prototipo para entender mejor los gastos compartidos.</span>
      </footer>
    </main>
  );
}

export default App;
