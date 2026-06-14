---
description: Revisa la exactitud jurídica de un juego o caso existente contra la biblioteca normativa, sin reconstruir el juego.
---

# /revisar-derecho

Vas a auditar la exactitud jurídica de un juego, caso o afirmación legal
existente. Esta es una revisión de contenido, NO una reconstrucción.

Qué revisar: $ARGUMENTS

## Pasos

1. Localiza el contenido a revisar (un archivo de juego, un caso, una frase).
   Si no está claro qué revisar, pídelo.

2. Invoca al agente `jurista-ddhh` para que, sobre ese contenido:
   - Confirme que el derecho está correctamente identificado y nombrado, y que
     se distinguen los derechos autónomos que suelen confundirse (intimidad,
     datos personales, honor; vida, vida digna, integridad; etc.).
   - Verifique cada cita legal (ley, artículo, numeral) contra la biblioteca
     `/public/biblioteca-juridica/` usando su `INDICE-BIBLIOTECA.md`. Abre el
     PDF para los datos críticos.
   - Marque cada dato con el semáforo: `[NORMA VERIFICADA]` o `[VERIFICAR EN R.O.]`.
   - Confirme que el lenguaje corresponde al nivel de edad (sin filtrar lenguaje
     legal a niveles infantiles).

3. Entrega un informe claro: qué está correcto, qué tiene errores, y la
   corrección concreta para cada error. No reescribas el juego entero salvo que
   se pida; el foco es la exactitud del derecho.

Si encuentras un error jurídico, dilo con claridad: la exactitud está por encima
de la comodidad del diseño.
