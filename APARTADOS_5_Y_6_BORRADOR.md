# 5. Tarjeta de prueba

**Hipótesis:** creemos que los estudiantes universitarios que comparten piso con otras dos o tres personas pueden utilizar el prototipo individualmente para registrar un gasto común, repartirlo correctamente y consultar los saldos sin ayuda. Esta prueba evalúa la comprensión del flujo, no la coordinación real entre convivientes.

**Selección de participantes:** participarán 10 estudiantes universitarios. Antes de la prueba se comprobará que viven con otras dos o tres personas y que comparten gastos domésticos. Quienes no cumplan ambas condiciones no formarán parte de la prueba.

**Prueba:** cada participante realizará individualmente la misma tarea en el prototipo, a partir de un escenario ficticio: tres convivientes comparten un gasto de 30 € en productos domésticos, pagado íntegramente por uno de ellos. El participante deberá registrar el gasto, indicar quién lo ha pagado, seleccionar a los tres participantes y consultar el reparto.

**Resultado correcto esperado:** cada conviviente asume 10 €. La persona que ha pagado debe aparecer con un saldo a favor de 20 €, mientras que las otras dos deben aparecer con un saldo pendiente de 10 € cada una.

**Métrica:** número de participantes que completan correctamente el registro, el reparto y la consulta de saldos en menos de dos minutos, sin ayuda. Se considera ayuda cualquier indicación sobre qué botón utilizar, qué opción seleccionar o cómo realizar el reparto. Se permite repetir literalmente el enunciado de la tarea, pero no orientar al participante. Un error en los saldos, necesitar ayuda o superar los dos minutos supone que la tarea no se ha superado.

**Umbral y decisión:** se considerará superada la prueba si al menos 8 de los 10 participantes completan correctamente la tarea. Los dos minutos se establecen como criterio inicial de diseño para esta primera prueba; no proceden de estudios previos ni de datos de referencia y podrán revisarse después de la primera sesión. El umbral de 8 sobre 10 es un criterio de decisión exigente y manejable para esta primera comprobación exploratoria, no una estimación de demanda ni una garantía estadística.

- Si alcanzamos 8/10 o más: consideraremos que el flujo supera esta primera prueba de comprensión y usabilidad. El siguiente paso será probarlo durante varias semanas en pisos reales, observando si distintos convivientes registran gastos y consultan sus cuentas de manera habitual.
- Si no alcanzamos 8/10: identificaremos los puntos de dificultad, realizaremos una única revisión del prototipo y repetiremos la prueba con otros 10 participantes del mismo segmento. Si tampoco alcanzamos el umbral en esa segunda prueba, dejaremos de desarrollar el flujo actual y replantearemos la solución antes de continuar. Esto no demostraría que el problema no existe; para cuestionar el problema sería necesaria una investigación adicional con usuarios.

**Control de las sesiones:** cada participante utilizará una ventana privada independiente. Al terminar, se cerrarán todas las ventanas privadas antes de iniciar la siguiente sesión, para evitar que se reutilicen datos locales de la persona anterior.

**Alcance:** la prueba mide si una persona puede utilizar el prototipo en una situación individual y puntual. No evalúa la coordinación entre convivientes, la participación habitual ni la disposición a utilizar una herramienta compartida. Por tanto, no valida S5 ni demuestra que la oportunidad esté confirmada.

# 6. Prototipo

**Prototipo:** CONVIV permite registrar un gasto común, seleccionar quién lo ha pagado y entre quiénes se reparte, y consultar los saldos acumulados de tres convivientes ficticios. Los datos se guardan en el almacenamiento local del navegador utilizado.

**Enlace público:** pendiente de despliegue en Vercel y de comprobar que abre correctamente desde un móvil mediante HTTPS. No se incluye un enlace provisional para no presentar como funcional una dirección que todavía no se ha verificado.

**Prompt utilizado:** no se utilizó un generador de aplicaciones ni un prompt único para producir el prototipo. Se construyó paso a paso en React y JavaScript a partir de los requisitos funcionales y del código revisado durante el desarrollo. Por tanto, no sería correcto inventar un prompt y presentarlo como si se hubiera utilizado. Si el profesor exige un prompt literal, habrá que realizar una generación real con una herramienta y conservar el texto exacto antes de incorporarlo.

**Tres funcionalidades descartadas para mantener el prototipo centrado:**

1. **Registro de cuentas e inicio de sesión.** Se elimina porque la prueba se centra en comprobar si una persona entiende el registro y el reparto de un gasto; crear cuentas añadiría pasos que no miden esa hipótesis.
2. **Invitaciones, sincronización entre móviles y gestión de grupos.** Se descartan porque requieren una infraestructura compartida y desplazarían la prueba hacia la coordinación entre usuarios, que esta primera tarjeta no evalúa.
3. **Avisos automáticos y recordatorios de pagos.** Se dejan fuera porque no son necesarios para completar la tarea de registrar, repartir y consultar saldos; incorporarlos introduciría otra funcionalidad que no se está midiendo.

**A quién se lo enseñaría:** a 10 estudiantes universitarios que vivan en un piso con otras dos o tres personas y compartan gastos domésticos. Cada uno realizaría la tarea de forma individual, con el mismo escenario ficticio y sin recibir indicaciones sobre cómo utilizar la interfaz.

**Estado de validación:** la lógica cuenta con tests automatizados. La interfaz en navegador, la persistencia tras recargar, la experiencia móvil y las sesiones con participantes siguen pendientes de verificación manual. No se presentan como realizadas.
