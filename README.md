# CONVIV — prototipo de gastos compartidos

Prototipo exploratorio para registrar un gasto común, repartirlo entre convivientes y consultar los saldos resultantes.

## Requisitos

- Node.js 20 o superior recomendado.
- npm.

## Instalación y ejecución

```bash
npm install
npm test
npm run dev
```

Vite mostrará la dirección local en la terminal. Para generar una versión de producción: `npm run build`.

## Qué incluye

- Tres participantes ficticios: Alex, Laura y Dani.
- Alcance deliberadamente reducido: no incluye chat, Bizum ni notificaciones.
- Registro de concepto, importe, pagador y personas entre las que se reparte.
- Reparto en céntimos enteros y consulta de saldos acumulados.
- Persistencia local en `localStorage` después de registrar el primer gasto.
- Validación del estado recuperado antes de utilizarlo.

## Decisiones y límites conocidos

- Los importes se convierten a céntimos enteros para evitar errores de precisión con decimales.
- Si el importe no se divide exactamente, los céntimos sobrantes se asignan por orden de la lista de participantes. En este prototipo, la primera persona de la lista asume primero los céntimos sobrantes. Es una regla sencilla, pero introduce un sesgo y no se plantea como una regla justa para un uso prolongado.
- La copia de seguridad conserva la versión almacenada anterior al primer guardado; no mantiene un historial de todas las versiones ni recupera automáticamente gastos descartados.
- Los datos se guardan en el navegador y dispositivo utilizados. No hay cuentas, sincronización entre móviles ni base de datos compartida. Por tanto, este prototipo no demuestra que varios convivientes puedan coordinarse en una misma herramienta.
- React se utiliza como práctica de desarrollo; para una interfaz de este tamaño podría bastar JavaScript sin framework.
- La comprobación de UUID requiere un contexto seguro HTTPS en producción (o localhost durante el desarrollo).

## Verificaciones

### Automatizadas

La batería de pruebas se ejecuta con `npm test` (`node --test`). Cubre la función de reparto, conversión de importes, creación de identificadores y validación del estado guardado. No prueba los componentes React ni sustituye las comprobaciones manuales de interfaz.

### Manuales — pendientes de ejecutar

Marcar cada punto únicamente después de realizarlo y anotar fecha, navegador y dispositivo:

- [ ] Registrar 30,00 € pagados por Alex y repartidos entre Alex, Laura y Dani: saldos +20,00 €, −10,00 € y −10,00 €.
- [ ] Registrar un segundo gasto y comprobar que los saldos se acumulan correctamente.
- [ ] Recargar la página y comprobar que los gastos y saldos persisten en el mismo navegador.
- [ ] Registrar un importe con coma decimal (por ejemplo, 12,50 €).
- [ ] Probar campos vacíos, importe no válido, cero, pagador excluido y reparto vacío; comprobar que aparece un error y la pantalla sigue funcionando.
- [ ] Abrir la versión desplegada desde un móvil mediante HTTPS y recorrer el flujo.

No se ha marcado ninguna de estas comprobaciones como realizada por el mero hecho de haber escrito el código.

## Prueba con participantes

El plan de la tarjeta es probar individualmente con 10 estudiantes que compartan piso con otras dos o tres personas y gastos domésticos. Cada persona debe utilizar una ventana privada independiente. Cerrar todas las ventanas privadas entre participantes para evitar que se reutilicen datos locales. Registrar si completa la tarea correctamente, sin ayuda y en menos de dos minutos. No introducir datos personales reales: utilizar el escenario ficticio definido en la tarjeta.
