// =============================================================================
// Contenido del juego "El Tribunal de la Igualdad" — Categoría Género y trabajo
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// Estructura 5 × 4 × 5: 4 niveles × 5 casos = 20 preguntas.
// El contenido jurídico fue VALIDADO por jurista-ddhh (Constitución, CEDAW,
// Ley Integral de Violencia de Género, Ley Violeta, Ley de Igualdad Salarial,
// Ley de Erradicación de Violencia y Acoso en el Trabajo). NO se modifica aquí.
//
// Regla crítica de graduación de lenguaje:
//   - Niñez (1) y Adolescencia (2): el campo `legal` es DATO INTERNO. Nunca se
//     renderiza al jugador (la UI lo ignora en estos niveles).
//   - Adultos jóvenes (3) y Liderazgo (4): SÍ se muestra derecho + ley + artículo.
//
// NOVEDAD: capa narrativa (SOLO Niñez). Cada caso del nivel 1 lleva
// `cierreNarrativo`: un sello cálido de Pax que se muestra en el Acto 3.
//
// NOVEDAD DE ESTE JUEGO: BLOQUEO PREMIUM. El Nivel 1 (Niñez) es LIBRE; los
// niveles 2, 3 y 4 son PREMIUM (`premium: true`). La lógica de acceso vive en el
// componente (reutiliza useRole de los MOOCs); aquí solo se marca el flag.
// =============================================================================

export type NivelId = 1 | 2 | 3 | 4;

export interface Opcion {
  texto: string;
}

export interface Caso {
  /** id legible: categoria-nivel-N  (p. ej. genero-laboral-ninez-1) */
  id: string;
  /** Aspecto/sub-tema del caso (igualdad, acoso, maternidad, etc.) */
  aspecto: string;
  /** Pista breve que ENSEÑA Thot (acto 1, plegable) */
  pistaThot: string;
  /** Enunciado del caso que presenta Themis (acto 2) */
  enunciado: string;
  opciones: string[];
  /** índice (0-based) de la opción correcta */
  correcta: number;
  retroAcierto: string;
  retroFallo: string;
  /**
   * Fundamento legal. DATO INTERNO en niveles 1 y 2 (no se renderiza).
   * Visible solo en niveles 3 y 4.
   */
  legal: {
    derecho: string;
    ley: string;
    articulo: string;
  };
  /** true = caso planteado como DILEMA (dos derechos en tensión / hallar el núcleo) */
  dilema?: boolean;
  /**
   * Sello narrativo cálido de Pax. SOLO presente en los casos de Niñez (nivel 1).
   * Si existe, se muestra en el Acto 3 tras resolver, como línea destacada en
   * dorado. En los demás niveles el campo no existe y no se renderiza.
   */
  cierreNarrativo?: string;
}

export interface Nivel {
  id: NivelId;
  slug: string;
  nombre: string;
  edad: string;
  /** Título temático del nivel (sello de Pax al cerrar) */
  tema: string;
  /** Mensaje cálido de cierre que da Pax al completar los 5 casos */
  cierrePax: string;
  /** Color del nivel (acento), tomado de la paleta de marca */
  acento: string;
  /** ¿Se muestra el bloque de fundamento legal en este nivel? */
  muestraLey: boolean;
  /** true = nivel bloqueado tras paywall Premium (Nivel 1 libre; 2-4 Premium) */
  premium?: boolean;
  casos: Caso[];
}

export const CATEGORIA = "Género y trabajo";

export const NIVELES: Nivel[] = [
  // ===========================================================================
  // NIVEL 1 · NIÑEZ (6-11) — LIBRE para todos (sin login). Con cierreNarrativo.
  // ===========================================================================
  {
    id: 1,
    slug: "ninez",
    nombre: "Niñez",
    edad: "6 a 11 años",
    tema: "El escudo de la igualdad",
    cierrePax:
      "¡Tu escudo de la igualdad brilla con toda su luz! Aprendiste que niñas y niños valen lo mismo, sueñan lo mismo y merecen el mismo respeto. Eres un guardián de la igualdad.",
    acento: "var(--color-thot)", // Thot enseña: nivel introductorio
    muestraLey: false,
    premium: false,
    casos: [
      {
        id: "genero-laboral-ninez-1",
        aspecto: "Igualdad / no discriminación",
        pistaThot:
          "Niñas y niños pueden jugar a lo mismo y soñar lo mismo. Los juegos y el deporte son para todos.",
        enunciado:
          "En el recreo, Mateo dice que “las niñas no pueden jugar fútbol” y no deja jugar a Valentina. ¿Qué es lo justo?",
        opciones: [
          "Valentina puede jugar igual que cualquiera; el deporte es para todos y todas.",
          "Solo los niños juegan fútbol.",
          "Valentina debe pedir permiso a los niños para jugar.",
        ],
        correcta: 0,
        retroAcierto:
          "¡Muy bien! Niñas y niños pueden jugar a lo mismo y soñar lo mismo. Nadie queda fuera por ser niña o niño.",
        retroFallo:
          "Casi. Lo justo es que todos y todas puedan jugar. Ser niña o niño no decide a qué se juega.",
        legal: {
          derecho: "Igualdad y no discriminación",
          ley: "Constitución",
          articulo: "Const. Art. 11.2 y 66.4",
        },
        cierreNarrativo:
          "Aprendiste que niñas y niños juegan a lo mismo. Tu escudo de la igualdad brilla más fuerte. ✦",
      },
      {
        id: "genero-laboral-ninez-2",
        aspecto: "Igualdad salarial",
        pistaThot:
          "Si dos personas hacen el mismo trabajo, merecen el mismo premio. Eso es ser justos.",
        enunciado:
          "Sara y Tomás hicieron exactamente el mismo trabajo en la feria de ciencias. Al final dan estrellitas de premio. ¿Cómo es lo justo?",
        opciones: [
          "La misma cantidad de estrellitas para los dos, porque hicieron el mismo trabajo.",
          "Más estrellitas para Tomás por ser niño.",
          "Más estrellitas para Sara por ser niña.",
        ],
        correcta: 0,
        retroAcierto:
          "¡Exacto! Mismo trabajo, mismo premio. Eso es ser justos.",
        retroFallo:
          "Piénsalo otra vez: si hicieron lo mismo, merecen lo mismo. Ni más ni menos por ser niño o niña.",
        legal: {
          derecho: "A trabajo de igual valor, igual remuneración",
          ley: "Constitución",
          articulo: "Const. Art. 326.4",
        },
        cierreNarrativo:
          "Defendiste que mismo trabajo merece mismo premio. Tu escudo crece. ✦",
      },
      {
        id: "genero-laboral-ninez-3",
        aspecto: "Acoso (protección)",
        pistaThot:
          "Cuando alguien te molesta una y otra vez, no te quedes callado: pide ayuda a una persona de confianza.",
        enunciado:
          "Un compañero molesta a Lucía todos los días, le quita sus cosas y se ríe de ella. Lucía se siente mal. ¿Qué debería hacer?",
        opciones: [
          "Contarle a una persona de confianza (su mamá, su papá o su maestra) para pedir ayuda.",
          "Quedarse callada y aguantar.",
          "Esconderse en el recreo para siempre.",
        ],
        correcta: 0,
        retroAcierto:
          "¡Sí! Cuando alguien te molesta una y otra vez, pedir ayuda a una persona de confianza es lo más valiente.",
        retroFallo:
          "Recuerda: nadie debe aguantar que lo molesten. Lo mejor es contarle a una persona de confianza.",
        legal: {
          derecho: "Vida libre de violencia (acoso psicológico)",
          ley: "Constitución / Ley Integral",
          articulo:
            "Const. Art. 66.3.b; Ley Integral Violencia de Género Art. 9.b",
        },
        cierreNarrativo:
          "Pediste ayuda con valentía. Cuidarte es de héroes. Tu escudo se ilumina. ✦",
      },
      {
        id: "genero-laboral-ninez-4",
        aspecto: "Derechos laborales / tareas del hogar",
        pistaThot:
          "Las tareas de la casa no tienen sexo: cualquiera puede lavar, cocinar o arreglar. Se reparten entre todos.",
        enunciado:
          "En casa de Ana, dicen que “lavar los platos es solo de mujeres” y “arreglar cosas es solo de hombres”. ¿Qué piensas?",
        opciones: [
          "Las tareas de la casa se reparten entre todos; cualquiera puede lavar o arreglar.",
          "Solo las mujeres lavan los platos.",
          "Solo los hombres arreglan cosas.",
        ],
        correcta: 0,
        retroAcierto:
          "¡Genial! En casa todos ayudan. Las tareas no tienen sexo: se reparten con respeto.",
        retroFallo:
          "Mira otra vez: cualquiera puede lavar o arreglar. Las tareas se comparten.",
        legal: {
          derecho: "Igualdad material y corresponsabilidad",
          ley: "Constitución / Ley Violeta",
          articulo: "Const. Art. 66.4; Ley Violeta Art. 3",
        },
        cierreNarrativo:
          "Entendiste que en casa todos ayudan. Tu escudo late con fuerza. ✦",
      },
      {
        id: "genero-laboral-ninez-5",
        aspecto: "Violencia simbólica / sueños",
        pistaThot:
          "Cualquier niña o niño puede soñar y ser la profesión que quiera. Nadie decide tu sueño por ti.",
        enunciado:
          "Daniel le dice a Camila que “no puede ser doctora porque es niña”. Camila sueña con curar animales. ¿Qué es verdad?",
        opciones: [
          "Camila puede ser lo que sueñe: doctora, veterinaria, ingeniera o lo que quiera.",
          "Las niñas no pueden tener esas profesiones.",
          "Camila debe elegir otro sueño “de niñas”.",
        ],
        correcta: 0,
        retroAcierto:
          "¡Así es! Las niñas y los niños pueden soñar y ser cualquier profesión. Nadie decide tu sueño por ti.",
        retroFallo:
          "Casi: ningún sueño está prohibido por ser niña o niño. Camila puede ser veterinaria si quiere.",
        legal: {
          derecho: "Igualdad; violencia simbólica que limita el proyecto de vida",
          ley: "Constitución / Ley Integral",
          articulo:
            "Const. Art. 11.2; Ley Integral Violencia de Género Art. 9.e",
        },
        cierreNarrativo:
          "Defendiste el sueño de Camila: ningún sueño tiene género. Tu escudo brilla al máximo. ✦",
      },
    ],
  },

  // ===========================================================================
  // NIVEL 2 · ADOLESCENCIA (12-17) — sin ley en pantalla · PREMIUM
  // ===========================================================================
  {
    id: 2,
    slug: "adolescencia",
    nombre: "Adolescencia",
    edad: "12 a 17 años",
    tema: "Tus primeros derechos en el trabajo",
    cierrePax:
      "Lo lograste: descubriste que la igualdad de oportunidades, el respeto y la vida libre de violencia te acompañan también en el trabajo. Sigue defendiéndolos con criterio.",
    acento: "var(--color-themis)", // Themis reta: distractores sutiles
    muestraLey: false,
    premium: true,
    casos: [
      {
        id: "genero-laboral-adolescencia-1",
        aspecto: "Igualdad / no discriminación",
        pistaThot:
          "Tu sexo no puede decidir a qué puesto u oportunidad accedes. Tienes derecho a las mismas oportunidades.",
        enunciado:
          "En una pasantía, le dicen a Karla: “este puesto es mejor para hombres, mejor toma uno de oficina”. ¿Qué derecho está en juego?",
        opciones: [
          "Su derecho a la igualdad de oportunidades, sin que el sexo decida qué puesto puede ocupar.",
          "Ninguno; la empresa decide y ya.",
          "Solo su derecho a renunciar.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Tienes derecho a las mismas oportunidades. Tu sexo no puede decidir a qué puesto accedes.",
        retroFallo:
          "Ojo: nadie puede cerrarte un puesto por ser mujer u hombre. Eso es tu derecho a la igualdad de oportunidades.",
        legal: {
          derecho: "Igualdad de oportunidades",
          ley: "Constitución / CEDAW",
          articulo: "Const. Art. 11.2 y 331; CEDAW Art. 11",
        },
      },
      {
        id: "genero-laboral-adolescencia-2",
        aspecto: "Igualdad salarial",
        pistaThot:
          "A igual trabajo, igual paga. Pagar menos a alguien por ser mujer es una desigualdad injusta.",
        enunciado:
          "Dos jóvenes hacen el mismo trabajo de medio tiempo, con las mismas horas y tareas. A ella le pagan menos “porque es mujer”. ¿Es correcto?",
        opciones: [
          "No: a igual trabajo le corresponde igual paga, sin importar el sexo.",
          "Sí, es normal que a las mujeres se les pague menos.",
          "Depende de si ella reclama o no.",
        ],
        correcta: 0,
        retroAcierto:
          "Exacto. Mismo trabajo, misma paga. Pagar menos por ser mujer es una desigualdad que la ley no permite.",
        retroFallo:
          "No: igual trabajo, igual paga. Pagar menos por ser mujer es discriminación salarial.",
        legal: {
          derecho: "Igualdad salarial",
          ley: "Constitución / Ley de Igualdad Salarial",
          articulo:
            "Const. Art. 326.4 y 331; Ley de Igualdad Salarial (R.O. 481, 2024)",
        },
      },
      {
        id: "genero-laboral-adolescencia-3",
        aspecto: "Acoso",
        pistaThot:
          "Los mensajes sexuales que no quieres son acoso, nunca tu culpa. Guarda pruebas y pide ayuda.",
        enunciado:
          "En su primer trabajo de fin de semana, un compañero mayor le manda mensajes incómodos de tipo sexual a Belén y le insiste aunque ella dice que no. ¿Qué debería hacer Belén?",
        opciones: [
          "Guardar los mensajes como prueba y contarlo a un adulto de confianza y a la empresa; eso es acoso y no debe permitirse.",
          "Pensar que es su culpa y borrar todo.",
          "Aguantar para no perder el trabajo.",
        ],
        correcta: 0,
        retroAcierto:
          "Bien. Eso es acoso sexual y nunca es culpa de quien lo recibe. Guardar pruebas y pedir ayuda es lo correcto.",
        retroFallo:
          "Importante: eso es acoso sexual; no es su culpa ni algo que deba aguantar. Pedir ayuda y guardar pruebas es lo correcto.",
        legal: {
          derecho: "Trabajo libre de acoso sexual",
          ley: "Constitución / Ley Violeta / Ley Integral",
          articulo:
            "Const. Art. 331; Ley Violeta Art. 9; Ley Integral Art. 9.c",
        },
      },
      {
        id: "genero-laboral-adolescencia-4",
        aspecto: "Derechos laborales / maternidad",
        pistaThot:
          "El embarazo no puede ser motivo de despido: la ley protege la maternidad y la estabilidad.",
        enunciado:
          "Una conocida de Sofía perdió su empleo apenas avisó que estaba embarazada. ¿Qué derecho la protege?",
        opciones: [
          "Su derecho a la estabilidad en el empleo: no pueden despedirla por estar embarazada.",
          "Ninguno; el embarazo es razón válida para despedir.",
          "Solo el derecho a buscar otro trabajo.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. El embarazo no puede ser motivo de despido; la ley protege la estabilidad y la maternidad.",
        retroFallo:
          "Ojo: despedir por embarazo está prohibido. Existe protección especial a la maternidad y a la estabilidad laboral.",
        legal: {
          derecho: "Estabilidad y protección de la maternidad",
          ley: "Constitución / CEDAW",
          articulo: "Const. Art. 332; CEDAW Art. 11.2.a",
        },
      },
      {
        id: "genero-laboral-adolescencia-5",
        aspecto: "Violencia de género",
        pistaThot:
          "Controlar, vigilar o humillar a la pareja es violencia, no amor. Tienes derecho a una vida libre de violencia.",
        enunciado:
          "El novio de una amiga revisa su celular, decide con quién puede hablar y la humilla cuando se enoja. ¿Cómo se llama esto?",
        opciones: [
          "Es violencia (psicológica y de control); nadie tiene derecho a controlarte ni humillarte.",
          "Es una muestra de amor y de que le importa.",
          "Es algo normal en las parejas.",
        ],
        correcta: 0,
        retroAcierto:
          "Así es. Controlar, vigilar y humillar es violencia, no amor. Tienes derecho a una vida libre de violencia.",
        retroFallo:
          "Cuidado: el control y la humillación son violencia, no amor. Es importante buscar apoyo de confianza.",
        legal: {
          derecho: "Vida libre de violencia (psicológica)",
          ley: "Constitución / Ley Integral",
          articulo: "Const. Art. 66.3.b; Ley Integral Art. 9.b",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 3 · ADULTOS JÓVENES (18-35) — se MUESTRA derecho + ley + artículo.
  // PREMIUM · P4 y P5 marcadas como DILEMA.
  // ===========================================================================
  {
    id: 3,
    slug: "adultos-jovenes",
    nombre: "Adultos jóvenes",
    edad: "18 a 35 años",
    tema: "El derecho exacto",
    cierrePax:
      "Equilibrio logrado. Identificaste el derecho preciso de cada caso y conoces la norma —Constitución, CEDAW y las leyes de igualdad y violencia— que respalda la igualdad en el trabajo.",
    acento: "var(--color-primary)", // verde institucional
    muestraLey: true,
    premium: true,
    casos: [
      {
        id: "genero-laboral-adultos-1",
        aspecto: "Igualdad / no discriminación",
        pistaThot:
          "Condicionar un empleo al sexo de la persona es discriminación prohibida.",
        enunciado:
          "Una oferta laboral dice “se busca vendedor, solo hombres, buena presencia”. ¿Es lícita?",
        opciones: [
          "No: condicionar el empleo al sexo es discriminación prohibida.",
          "Sí, la empresa puede pedir el perfil que quiera, incluido el sexo.",
          "Es lícita si justifica que “el cliente lo prefiere”.",
        ],
        correcta: 0,
        retroAcierto: "Correcto. Exigir un sexo determinado es discriminación.",
        retroFallo: "Es ilícito: el sexo no puede ser requisito del puesto.",
        legal: {
          derecho: "Igualdad y no discriminación",
          ley: "Constitución / CEDAW",
          articulo: "Const. Art. 11.2, 66.4 y 331; CEDAW Art. 11.1.b",
        },
      },
      {
        id: "genero-laboral-adultos-2",
        aspecto: "Igualdad salarial",
        pistaThot:
          "A trabajo de igual valor, igual remuneración: la brecha salarial por género es discriminatoria.",
        enunciado:
          "En una empresa, mujeres y hombres en el mismo cargo, con iguales funciones y desempeño, reciben distinto sueldo en perjuicio de ellas. ¿Qué principio se vulnera?",
        opciones: [
          "“A trabajo de igual valor, igual remuneración”; hay brecha salarial discriminatoria.",
          "La libre contratación: la empresa fija sueldos sin límite.",
          "Nada: la diferencia de sueldo siempre es decisión privada del empleador.",
        ],
        correcta: 0,
        retroAcierto: "Correcto. Se vulnera la igualdad salarial.",
        retroFallo:
          "Se vulnera el principio “a trabajo de igual valor, igual remuneración”.",
        legal: {
          derecho: "Igualdad salarial",
          ley: "Constitución / Ley de Igualdad Salarial / CEDAW",
          articulo:
            "Const. Art. 326.4 y 331; Ley de Igualdad Salarial (R.O. 481, 2024); CEDAW Art. 11.1.d",
        },
      },
      {
        id: "genero-laboral-adultos-3",
        aspecto: "Acoso laboral vs. acoso sexual",
        pistaThot:
          "El acoso laboral hostiga y daña la dignidad; el acoso sexual tiene connotación sexual. No son lo mismo.",
        enunciado:
          "Un jefe asigna a una trabajadora tareas humillantes, la aísla del equipo y la descalifica en público de forma reiterada, sin contenido sexual. ¿Qué figura es?",
        opciones: [
          "Acoso laboral (hostigamiento que menoscaba su dignidad), no acoso sexual.",
          "Acoso sexual.",
          "Una facultad normal de dirección del empleador.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Es acoso laboral: hostigamiento que daña la dignidad, sin connotación sexual.",
        retroFallo:
          "Es acoso LABORAL (no sexual): hostigamiento que menoscaba la dignidad.",
        legal: {
          derecho: "Trabajo libre de acoso laboral",
          ley: "Ley de Erradicación de Violencia y Acoso Laboral / Constitución",
          articulo:
            "Ley de Erradicación de Violencia y Acoso en el Trabajo (R.O. 559, 2024); Const. Art. 331",
        },
      },
      {
        id: "genero-laboral-adultos-4",
        aspecto: "Derechos laborales / maternidad",
        dilema: true,
        pistaThot:
          "Despedir o no renovar por embarazo o maternidad está prohibido: hay estabilidad reforzada.",
        enunciado:
          "Una empresa quiere no renovar el contrato a una trabajadora “para evitar pagarle la licencia de maternidad”. ¿Qué ocurre jurídicamente?",
        opciones: [
          "Está prohibido: despedir o discriminar por embarazo/maternidad vulnera la estabilidad reforzada.",
          "Es válido, porque el contrato simplemente no se renueva.",
          "Es válido si le pagan una bonificación.",
        ],
        correcta: 0,
        retroAcierto: "Correcto. Hay protección reforzada a la maternidad.",
        retroFallo: "Es discriminación por maternidad, prohibida.",
        legal: {
          derecho: "Protección reforzada de la maternidad",
          ley: "Constitución / CEDAW",
          articulo: "Const. Art. 332 y 326.2; CEDAW Art. 11.2.a",
        },
      },
      {
        id: "genero-laboral-adultos-5",
        aspecto: "Violencia económica",
        dilema: true,
        pistaThot:
          "Pagar menos por igual tarea no solo viola la igualdad salarial: puede ser violencia económica.",
        enunciado:
          "En un mismo lugar de trabajo, a una mujer le pagan un salario menor que a su compañero por la misma tarea, de forma sistemática. Además del derecho a la igualdad salarial, ¿qué otra figura puede configurarse?",
        opciones: [
          "Violencia económica y patrimonial en el ámbito laboral.",
          "Violencia física.",
          "Ninguna; solo es un tema de sueldos.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Pagar menos por igual tarea en un mismo lugar de trabajo se define expresamente como violencia económica.",
        retroFallo:
          "Es violencia económica y patrimonial: la ley nombra “un salario menor por igual tarea en un mismo lugar de trabajo”.",
        legal: {
          derecho: "Violencia económica y patrimonial (ámbito laboral)",
          ley: "Ley Integral de Violencia de Género / Constitución",
          articulo: "Ley Integral Art. 9.d.v y 11.c; Const. Art. 326.4",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 4 · LIDERAZGO — todas DILEMA (distractor de derecho cercano); norma
  // completa. PREMIUM.
  // ===========================================================================
  {
    id: 4,
    slug: "liderazgo",
    nombre: "Liderazgo",
    edad: "Formación de liderazgo",
    tema: "El núcleo del derecho",
    cierrePax:
      "Maestría alcanzada. Supiste distinguir igualdad formal y material, ver cuándo concurren varios derechos y exigir prevención e irrenunciabilidad. Listo para liderar la igualdad de género en el trabajo.",
    acento: "var(--color-gold)", // dorado justicia: nivel experto
    muestraLey: true,
    premium: true,
    casos: [
      {
        id: "genero-laboral-liderazgo-1",
        aspecto: "Igualdad formal vs. material",
        dilema: true,
        pistaThot:
          "La igualdad formal es la regla igual en el papel; la material busca el resultado real e igual, con acción afirmativa.",
        enunciado:
          "Como líder de RR.HH. diseñas una política que, además de prohibir el trato desigual, fija una meta de paridad y cupos de promoción para mujeres mientras se cierra la brecha histórica. ¿Qué dimensión del derecho a la igualdad aplicas?",
        opciones: [
          "Igualdad material (sustantiva), mediante acción afirmativa, además de la igualdad formal.",
          "Solo igualdad formal (mismas reglas en el papel).",
          "Es una discriminación inversa prohibida por la Constitución.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Vas más allá de la igualdad formal: aplicas la igualdad material vía acción afirmativa.",
        retroFallo:
          "Distinción clave: lo que aplicas es igualdad material/sustantiva con acción afirmativa, permitida por la Constitución. No es discriminación inversa.",
        legal: {
          derecho: "Igualdad material (acción afirmativa); cercano: igualdad formal",
          ley: "Constitución",
          articulo: "Const. Art. 66.4 y 11.2",
        },
      },
      {
        id: "genero-laboral-liderazgo-2",
        aspecto: "Igualdad salarial vs. violencia económica",
        dilema: true,
        pistaThot:
          "Sobre un mismo hecho pueden concurrir derechos distintos: igualdad salarial y violencia económica no son lo mismo.",
        enunciado:
          "Una auditoría detecta brecha salarial estructural en perjuicio de mujeres. Una asesora dice “esto es solo violencia económica de género”; otra dice “es solo un incumplimiento de igualdad salarial”. ¿Qué es lo más preciso?",
        opciones: [
          "Ambas cosas: se vulnera el derecho autónomo a la igualdad salarial y, además, puede configurarse violencia económica; son derechos distintos que concurren.",
          "Únicamente violencia económica de género.",
          "Únicamente incumplimiento administrativo de igualdad salarial, sin relación con violencia.",
        ],
        correcta: 0,
        retroAcierto: "Correcto. Son derechos autónomos que concurren.",
        retroFallo:
          "No es “solo” una u otra: concurren igualdad salarial y violencia económica, derechos distintos sobre el mismo hecho.",
        legal: {
          derecho: "Igualdad salarial + violencia económica (concurren)",
          ley: "Constitución / Ley de Igualdad Salarial / Ley Integral",
          articulo:
            "Const. Art. 326.4 y 331; Ley de Igualdad Salarial (R.O. 481, 2024); Ley Integral Art. 9.d.v y 10",
        },
      },
      {
        id: "genero-laboral-liderazgo-3",
        aspecto: "Acoso — obligaciones del empleador",
        dilema: true,
        pistaThot:
          "Frente al acoso, el deber del empleador es preventivo: protocolo, socialización y capacitación, no esperar la denuncia.",
        enunciado:
          "Diriges una empresa. ¿Cuál es la conducta jurídicamente exigible frente a la prevención de violencia y acoso en el trabajo?",
        opciones: [
          "Implementar protocolo antiacoso, socializarlo y capacitar/gestionar riesgos psicosociales, conforme a la normativa vigente.",
          "Esperar a que haya una denuncia formal antes de hacer cualquier cosa.",
          "Resolverlo informalmente y sin registros para “cuidar el clima laboral”.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Hay deber de prevención: protocolo, socialización y gestión de riesgos psicosociales.",
        retroFallo:
          "El deber es preventivo y documentado: protocolo, socialización y gestión de riesgos psicosociales.",
        legal: {
          derecho: "Deber de prevención de violencia y acoso laboral",
          ley: "Ley de Erradicación de Violencia y Acoso Laboral / Ley Violeta / Constitución",
          articulo:
            "Ley de Erradicación de Violencia y Acoso en el Trabajo (R.O. 559, 2024); Ley Violeta Art. 9; Const. Art. 331",
        },
      },
      {
        id: "genero-laboral-liderazgo-4",
        aspecto: "Irrenunciabilidad",
        dilema: true,
        pistaThot:
          "Los derechos laborales son irrenunciables: una renuncia firmada a la igualdad o la maternidad es nula.",
        enunciado:
          "Una trabajadora “acepta por escrito” renunciar a su derecho a igual remuneración y a la protección por maternidad a cambio de conservar el puesto. ¿Qué valor tiene ese acuerdo?",
        opciones: [
          "Ninguno: los derechos laborales son irrenunciables; la estipulación en contrario es nula.",
          "Es válido porque ella firmó con su consentimiento.",
          "Es válido si fue ante un notario.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Los derechos laborales son irrenunciables; será nula toda estipulación en contrario.",
        retroFallo:
          "Esa renuncia es nula: los derechos laborales son irrenunciables.",
        legal: {
          derecho: "Irrenunciabilidad de los derechos laborales",
          ley: "Constitución / CEDAW",
          articulo: "Const. Art. 326.2 y 326.3; Art. 332; CEDAW Art. 11.2",
        },
      },
      {
        id: "genero-laboral-liderazgo-5",
        aspecto: "Violencia de género — concurrencia de tipos",
        dilema: true,
        pistaThot:
          "La violencia de género en el trabajo puede darse en varios tipos a la vez (psicológica, económica).",
        enunciado:
          "En una organización, una trabajadora sufre simultáneamente: descrédito público por su trabajo, control de su jornada con humillaciones y negativa a respetar su lactancia. ¿Cómo lo calificas con mayor precisión jurídica?",
        opciones: [
          "Violencia de género en el ámbito laboral, con concurrencia de tipos (psicológica y económica/patrimonial), que admite varias formas a la vez.",
          "Es un único acto de violencia física.",
          "Es solo un conflicto laboral ordinario sin enfoque de género.",
        ],
        correcta: 0,
        retroAcierto:
          "Correcto. Es violencia de género en el ámbito laboral, con varios tipos concurriendo.",
        retroFallo:
          "Es violencia de género en el ámbito laboral, con varios tipos a la vez (psicológica y económica).",
        legal: {
          derecho: "Violencia de género en el ámbito laboral (concurrencia de tipos)",
          ley: "Ley Integral de Violencia de Género / Constitución",
          articulo:
            "Ley Integral Art. 9.b, 9.d, 10 y 11.c; Const. Art. 66.3.b y 331",
        },
      },
    ],
  },
];
