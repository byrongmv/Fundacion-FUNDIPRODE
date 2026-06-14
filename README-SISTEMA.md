# Estudio "Derechos en Línea" — sistema de agentes para Claude Code

Mini-estudio para crear juegos educativos de derechos humanos de FUNDIPRODE,
directamente desde Claude Code. Cuatro agentes especializados, tres comandos y
dos bibliotecas de conocimiento trabajando juntos.

---

## Dónde va cada archivo

```
mi-plataforma/
├── .claude/
│   ├── agents/
│   │   ├── director-fundiprode.md      ← orquesta a los demás
│   │   ├── jurista-ddhh.md             ← exactitud jurídica
│   │   ├── disenador-juego.md          ← mecánica por nivel
│   │   └── desarrollador-web.md        ← código Next.js + marca
│   └── commands/
│       ├── nuevo-juego.md              ← /nuevo-juego
│       ├── revisar-derecho.md          ← /revisar-derecho
│       └── mejorar-juego.md            ← /mejorar-juego
└── public/
    ├── biblioteca-juridica/            ← 52 normas + INDICE-BIBLIOTECA.md
    └── manual de diseño y referencias/ ← Manual de Marca + avatares
```

Crea las carpetas si no existen:
```bash
mkdir -p .claude/agents .claude/commands
```
Luego coloca cada `.md` en su carpeta.

---

## El equipo

| Agente | Rol | Consulta |
|--------|-----|----------|
| **director-fundiprode** | Coordina el flujo y cuida la coherencia con la misión y marca. Punto de entrada. | a los otros 3 |
| **jurista-ddhh** | Identifica el derecho autónomo, verifica la cita, gradúa el lenguaje por nivel. | biblioteca-juridica |
| **disenador-juego** | Propone 2-3 mecánicas por nivel; la persona elige. | manuales FUNDIPRODE |
| **desarrollador-web** | Construye el juego en React/Next.js, accesible y con la marca. | Manual de Marca |

Principio que cruza todo el sistema: **cada derecho es autónomo** (intimidad ≠
datos personales ≠ honor; vida ≠ vida digna ≠ integridad). No hay "tres grandes
categorías con subcategorías".

---

## Los comandos

- **/nuevo-juego** `<tema o derecho>` — crea un juego de principio a fin
  (encuadre → jurista → diseñador → desarrollador → visto bueno).
- **/revisar-derecho** `<juego o caso>` — audita solo la exactitud jurídica
  contra la biblioteca, sin reconstruir.
- **/mejorar-juego** `<juego + objetivo>` — sube el nivel (interactividad,
  diseño, accesibilidad, dificultad) sin perder exactitud ni marca.

---

## Flujo de un juego nuevo

```
persona: /nuevo-juego datos personales de menores, nivel adolescencia
   │
   ▼
director  → encuadra (¿nivel?, ¿dónde vive?)
   │
   ▼
jurista   → derecho a la protección de datos (Art. 66.19 Constitución;
            Reglamento LOPDP Art. 19: 15 años) [NORMA VERIFICADA]
   │        + casos con su retroalimentación y brújula
   ▼
diseñador → propone: A) clasificador  B) detector de amenazas  C) ¿V o F?
            persona elige ───────────────────────────────┐
   │                                                       │
   ▼                                                       ▼
desarrollador → construye el juego en Next.js, accesible, con Themis (reta)
   │             y la estética que corresponda
   ▼
director  → visto bueno (exactitud, nivel, identidad, funciona, misión)
   │
   ▼
juego listo en src/app/derechos-en-linea/juegos/<slug>/
```

---

## Notas de mantenimiento

- La biblioteca tiene duplicados (Constitución, CNA, LOPDP, LOEI). El
  `INDICE-BIBLIOTECA.md` señala cuál usar; considera borrar los repetidos.
- Algunos archivos de la biblioteca tienen nombre poco claro (`convsp`,
  `CTC-XXVII-18`, `Decreto_191`): conviene abrirlos y etiquetarlos en el índice.
- La carpeta de identidad tiene espacios en el nombre (`manual de diseño y
  referencias`). Funciona, pero renombrarla sin espacios (`identidad-visual`)
  simplifica los comandos. Si lo haces, actualiza la ruta en `desarrollador-web.md`.
- En `model:` de cada agente puse `opus`. Para ahorrar, los de menos riesgo
  (diseñador, director) pueden ir en `sonnet`; deja el jurista en opus.
- Instala el plugin oficial de diseño en tu terminal para mantener calidad:
  `/plugin install frontend-design@claude-plugins-official`.

---

## Pendientes sugeridos

- Construir el primer juego real con `/nuevo-juego` y validar el flujo completo.
- Una "biblioteca de componentes" compartida (botón, tarjeta, balanza de Pax,
  marco HUD) para que todos los juegos reutilicen las mismas piezas.
- Definir cómo se guarda el progreso del jugador entre niveles.
