/* =============================================================================
   guardar-progreso.js — guardado de progreso para los MOOCs HTML estáticos.

   Se incluye en los HTML de los MOOCs y expone la función global
   window.registrarAvanceFundiprode(...) que el MOOC llama al completar un nivel.

   IMPORTANTE — nombre único: el motor de los MOOCs ya define su propia
   función interna `guardarProgreso()` (almacenamiento local del juego). Por eso
   esta función usa un nombre DISTINTO (registrarAvanceFundiprode) para NO
   colisionar con la del motor.

   El usuario se identifica en el SERVIDOR mediante la sesión de Clerk (cookie
   enviada en el fetch same-origin). NO se envía el userId desde el cliente: el
   endpoint /api/progreso usa auth() y descarta cualquier userId del cuerpo.
   ========================================================================== */
(function () {
  function registrarAvanceFundiprode(modulo, tipo, nivel, puntaje, totalPreguntas) {
    try {
      var respuestasCorrectas = Math.round((puntaje / 100) * totalPreguntas);

      fetch("/api/progreso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin", // envía la cookie de sesión de Clerk
        body: JSON.stringify({
          modulo: modulo,
          tipo: tipo,
          nivel: Number(nivel),
          puntaje: puntaje,
          totalPreguntas: totalPreguntas,
          respuestasCorrectas: respuestasCorrectas,
          completado: true,
        }),
      }).catch(function (err) {
        // No interrumpe el juego: solo deja constancia en consola.
        console.error("guardarProgreso: no se pudo guardar el progreso", err);
      });
    } catch (err) {
      console.error("registrarAvanceFundiprode: error inesperado", err);
    }
  }

  // Exponer como función global (nombre único) para que los HTML la invoquen.
  window.registrarAvanceFundiprode = registrarAvanceFundiprode;
})();
