# Cómo instalar el sistema en Claude Code — paso a paso

Guía de instalación del estudio "Derechos en Línea" en tu proyecto
`mi-plataforma`. Sigue los pasos en orden. Es de una sola vez.

---

## Idea clave (léela primero)

Los agentes y comandos NO se pegan en el prompt. Son ARCHIVOS que van en
carpetas con nombres especiales. Claude Code los detecta SOLO por estar ahí:

- Agentes → `.claude/agents/`  → se invocan diciendo "usa el agente X"
- Comandos → `.claude/commands/` → se invocan con `/nombre`

No tienes que indicarle dónde están en cada mensaje. Una vez instalados, ya
existen para siempre en ese proyecto.

Los documentos de conocimiento (estructura, índice, readme) sí son archivos
normales que los agentes leen; van en las rutas indicadas abajo.

---

## Mapa final de archivos

```
mi-plataforma/
├── ESTRUCTURA-CONTENIDO.md          ← raíz del proyecto
├── README-SISTEMA.md                ← raíz del proyecto
├── .claude/
│   ├── agents/
│   │   ├── director-fundiprode.md
│   │   ├── jurista-ddhh.md
│   │   ├── disenador-juego.md
│   │   └── desarrollador-web.md
│   └── commands/
│       ├── nuevo-juego.md
│       ├── revisar-derecho.md
│       └── mejorar-juego.md
└── public/
    ├── biblioteca-juridica/
    │   ├── INDICE-BIBLIOTECA.md      ← aquí dentro
    │   └── (los 52 PDFs/docx)
    └── manual de diseño y referencias/
        └── (Manual de Marca + avatares)
```

---

## Pasos

### 1. Descarga los archivos
Baja los 11 archivos `.md` que te entregó este chat a tu computadora (a tu
carpeta de Descargas, por ejemplo).

### 2. Crea las carpetas del sistema
Abre Claude Code en la carpeta del proyecto y, en la terminal:

```bash
mkdir -p .claude/agents .claude/commands
```

### 3. Coloca cada archivo en su lugar
Puedes arrastrarlos en el explorador de Windows, o moverlos por terminal.
Ubicación de cada uno:

- `.claude/agents/` → director-fundiprode.md, jurista-ddhh.md,
  disenador-juego.md, desarrollador-web.md
- `.claude/commands/` → nuevo-juego.md, revisar-derecho.md, mejorar-juego.md
- raíz del proyecto → ESTRUCTURA-CONTENIDO.md, README-SISTEMA.md
- `public/biblioteca-juridica/` → INDICE-BIBLIOTECA.md

### 4. Verifica que Claude Code los detecta
En Claude Code, escribe `/` y deberías ver aparecer `/nuevo-juego`,
`/revisar-derecho` y `/mejorar-juego` en la lista de comandos. Si aparecen, los
comandos están bien instalados. Para los agentes, puedes pedir: "lista los
agentes disponibles" o "usa el agente director-fundiprode para…".

### 5. Ajustes de una sola vez (recomendado)
Pídele a Claude Code en tu terminal:

```
Lista los archivos de public/biblioteca-juridica/ y corrige los nombres
en INDICE-BIBLIOTECA.md para que coincidan con los reales. Luego abre
convsp, CTC-XXVII-18 y Decreto_191 y dime qué son para etiquetarlos.
```

Esto afina el índice con los nombres exactos de tus 52 documentos.

### 6. (Opcional) Instala el plugin de diseño
```
/plugin install frontend-design@claude-plugins-official
```

### 7. Primera prueba real
```
/nuevo-juego datos personales de menores, categoría ciberseguridad, nivel adolescencia
```
Observa cómo el director llama al jurista (verifica en la biblioteca), luego al
diseñador (te ofrece mecánicas), luego al desarrollador (construye el .tsx).

---

## Preguntas frecuentes

**¿Tengo que mencionar los agentes en cada prompt?**
No. Una vez en `.claude/agents/`, están siempre disponibles. El comando
`/nuevo-juego` ya sabe a qué agentes llamar.

**¿Y si quiero invocar un agente suelto?**
Di: "usa el agente jurista-ddhh para revisar este caso…". Claude Code lo
encuentra por su nombre.

**¿Los documentos de la raíz hay que mencionarlos?**
No hace falta: los agentes ya tienen escrita la instrucción de leerlos
(ESTRUCTURA-CONTENIDO, INDICE-BIBLIOTECA) cuando los necesitan.

**¿Esto funciona en cualquier carpeta?**
Los agentes y comandos en `.claude/` aplican a ESTE proyecto. Si abres otro
proyecto, no estarán (a menos que los copies o los pongas como globales en
`~/.claude/`).

**¿Y si cambio el nombre de "manual de diseño y referencias"?**
Actualiza la ruta dentro de `desarrollador-web.md` para que coincida.
