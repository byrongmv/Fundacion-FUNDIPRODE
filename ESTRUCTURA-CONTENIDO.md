# Estructura de contenido — "Derechos en Línea" de FUNDIPRODE

Documento maestro. TODOS los agentes (director, jurista, diseñador,
desarrollador) deben respetar esta estructura. Es la columna vertebral del
proyecto.

---

## La estructura: 5 × 4 × 5 = 100

```
5 CATEGORÍAS
  └── cada categoría tiene 4 NIVELES
        └── cada nivel tiene 5 PREGUNTAS/JUEGOS

5 categorías × 4 niveles × 5 preguntas = 100 preguntas en total
20 juegos/preguntas por categoría (4 niveles × 5)
```

### Las 5 categorías
Corresponden a los manuales y áreas temáticas de FUNDIPRODE:

1. **NNA** — Niñez, niñez y adolescencia (derechos del niño, identidad, protección).
2. **Ciberseguridad y datos** — protección de datos, intimidad, entorno digital.
3. **Género y laboral** — igualdad, no discriminación, violencia y acoso, derechos laborales.
4. **Ambiental** — derechos de la naturaleza, agua, ambiente sano.
5. **Mecanismos de protección** — a qué institución acudir, cómo exigir derechos.

### Los 4 niveles (dentro de CADA categoría)
Son los mismos cuatro en las cinco categorías:

1. **Niñez** — 6 a 11 años.
2. **Adolescencia** — 12 a 17 años.
3. **Adultos jóvenes** — 18 a 35 años.
4. **Liderazgo** — adultos / formación de liderazgo.

---

## El nivel manda: complejidad y opciones

El nivel NO es solo un cambio de vocabulario. Define la complejidad del caso, el
lenguaje, y especialmente el tipo y número de opciones de respuesta (los
distractores). Esta es la tabla que todos los agentes aplican:

| Nivel | Edad | Lenguaje | Complejidad del caso | Opciones de respuesta |
|-------|------|----------|----------------------|------------------------|
| **1 Niñez** | 6–11 | "poder mágico", "escudo"; SIN leyes ni artículos visibles | 1 idea por caso, situación cotidiana y clara | 2–3 opciones; la correcta es claramente distinta de las demás (bien vs. mal) |
| **2 Adolescencia** | 12–17 | se nombra el derecho en lenguaje natural; la cita queda como cierre | matiz simple, casos de su mundo (apps, redes, colegio) | 3 opciones; 1 distractor plausible, no absurdo |
| **3 Adultos jóvenes** | 18–35 | derecho + ley + artículo explícitos | distinciones reales entre derechos autónomos | 3–4 opciones; distractores = derechos cercanos pero incorrectos |
| **4 Liderazgo** | adultos | norma fina, jurisprudencia, tensiones | dilema con varios derechos en tensión; hay que hallar el núcleo | 4 opciones; varias plausibles, el reto es distinguir el núcleo correcto |

Principio rector: **a mayor nivel, el error debe ser más tentador.** Para público
mayor, lo obvio aburre. La dificultad sube por la finura del distractor, no por
la cantidad de texto. Un nivel 4 que ofrece "intimidad" cuando la respuesta es
"protección de datos" enseña a distinguir derechos autónomos que se parecen.

Cada derecho es autónomo: intimidad ≠ datos personales ≠ honor; vida ≠ vida
digna ≠ integridad. Los distractores de nivel 3–4 se construyen justamente con
esos derechos vecinos.

---

## Las 5 preguntas de un nivel

Dentro de un nivel, las 5 preguntas deben:
- Cubrir aspectos distintos del tema (no 5 veces la misma idea).
- Mantener una dificultad coherente con el nivel (no colar una de nivel 4 en
  un set de nivel 2).
- Progresar suavemente: la primera entra en confianza, las últimas exigen más.

---

## Cómo lo usa cada agente

- **director** — verifica que cada juego declare a qué categoría, nivel y número
  de pregunta pertenece, y que encaje en el mapa 5×4×5 sin huecos ni repetidos.
- **jurista-ddhh** — gradúa el lenguaje y los distractores jurídicos según la
  fila del nivel. En nivel 1–2 nunca muestra artículos al participante.
- **disenador-juego** — elige mecánica y calibra número/tipo de opciones según
  la tabla. Las 5 preguntas de un nivel cubren aspectos distintos.
- **desarrollador-web** — construye respetando el nivel; el componente sabe a qué
  categoría/nivel pertenece para aplicar la estética y dificultad correctas.

---

## Mapa de progreso (para no perderse)

Para llevar la cuenta de las 100 preguntas, se sugiere un identificador:
`categoria-nivel-N` (p. ej. `datos-adolescencia-3` = categoría Ciberseguridad y
datos, nivel Adolescencia, pregunta 3). Así se ve de un vistazo qué está hecho y
qué falta para completar el 5×4×5.
