---
description: Crea un juego educativo nuevo de "Derechos en Línea" de principio a fin, coordinando a los agentes jurista, diseñador y desarrollador.
---

# /nuevo-juego

Vas a crear un juego educativo nuevo para la plataforma "Derechos en Línea" de
FUNDIPRODE, coordinando todo el estudio. Actúa como el **director-fundiprode** y
sigue su flujo de principio a fin.

Tema o derecho solicitado: $ARGUMENTS

## Pasos

1. **Encuadre.** Si el tema, el nivel de edad o el lugar donde vivirá el juego
   no están claros en lo que pidió la persona, pregúntalo ANTES de continuar.
   No asumas el nivel: niñez (6-11), adolescencia (12-17), adultos jóvenes
   (18-35) o liderazgo cambian todo.

2. **Derecho.** Invoca al agente `jurista-ddhh` para identificar el/los
   derecho(s) autónomo(s) en juego, verificar la cita contra la biblioteca
   (`/public/biblioteca-juridica/` y su `INDICE-BIBLIOTECA.md`), fijar el
   lenguaje del nivel y redactar los casos con su retroalimentación. Recuerda
   que cada derecho es autónomo (intimidad ≠ datos personales ≠ honor).

3. **Mecánica.** Invoca al agente `disenador-juego` para que proponga 2-3
   mecánicas apropiadas al nivel, con su recomendación. PRESENTA esas opciones a
   la persona y espera que elija. No elijas tú.

4. **Construcción.** Una vez elegida la mecánica, invoca al agente
   `desarrollador-web` para construir el componente Next.js accesible, con la
   identidad del Manual de Marca y el personaje según su rol (Thot enseña,
   Themis reta, Pax premia y cierra).

5. **Visto bueno.** Pasa la lista de control del director (exactitud, nivel,
   identidad, funciona, misión). Si algo falla, devuélvelo al agente que
   corresponda antes de cerrar.

6. **Cierre.** Resume qué se construyó, dónde quedó el archivo, cómo probarlo y
   qué quedó pendiente.

Mantén la misión de FUNDIPRODE presente: acercar el conocimiento de los derechos
de forma clara, amable y digna, transmitiendo comunidad, conocimiento y cercanía.
