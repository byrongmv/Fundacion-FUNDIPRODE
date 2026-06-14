// =============================================================================
// Contenido del juego "El Juicio de Themis" — Categoría Niñez y Adolescencia
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// Estructura 5 × 4 × 5: 4 niveles × 5 casos = 20 preguntas.
// El contenido jurídico fue VALIDADO por jurista-ddhh (CNA 2025, Const. 44-46,
// CRC). NO se modifica aquí.
//
// Regla crítica de graduación de lenguaje:
//   - Niñez (1) y Adolescencia (2): el campo `legal` es DATO INTERNO. Nunca se
//     renderiza al jugador (la UI lo ignora en estos niveles).
//   - Adultos jóvenes (3) y Liderazgo (4): SÍ se muestra derecho + ley + artículo.
//
// NOVEDAD: capa narrativa "El Sendero de Pax" (SOLO Niñez). Cada caso del nivel 1
// lleva `cierreNarrativo`: un sello cálido de Pax que se muestra en el Acto 3.
// =============================================================================

export type NivelId = 1 | 2 | 3 | 4;

export interface Opcion {
  texto: string;
}

export interface Caso {
  /** id legible: categoria-nivel-N  (p. ej. nna-ninez-1) */
  id: string;
  /** Aspecto/sub-tema del caso (identidad, integridad, educación, etc.) */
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
   * Sello narrativo cálido de Pax ("El Sendero de Pax"). SOLO presente en los
   * casos de Niñez (nivel 1). Si existe, se muestra en el Acto 3 tras resolver,
   * como línea destacada en dorado. En los demás niveles el campo no existe y
   * no se renderiza (sin cambios respecto al motor original).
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
  casos: Caso[];
}

export const CATEGORIA = "Niñez y adolescencia";

export const NIVELES: Nivel[] = [
  // ===========================================================================
  // NIVEL 1 · NIÑEZ (6-11) — "El Sendero de Pax" (sin ley en pantalla)
  // Cada caso lleva `cierreNarrativo`: el escudo de Pax crece con cada acierto.
  // ===========================================================================
  {
    id: 1,
    slug: "ninez",
    nombre: "Niñez",
    edad: "6 a 11 años",
    tema: "El Sendero de Pax",
    cierrePax:
      "¡Tu escudo brilla con toda su luz! Aprendiste que tu nombre, tu cuerpo, tu escuela y tu voz son tesoros tuyos. Eres un guardián de tus derechos.",
    acento: "var(--color-thot)", // Thot enseña: nivel introductorio
    muestraLey: false,
    casos: [
      {
        id: "nna-ninez-1",
        aspecto: "Identidad",
        pistaThot:
          "Tu nombre te acompaña desde que naciste y es solo tuyo. Nadie te lo puede cambiar ni quitar.",
        enunciado:
          "Themis tiene un nombre que le pusieron al nacer, y es solo suyo. Una niña nueva dice: “no quiero decir mi nombre, llámenme como quieran”. ¿Qué es lo más bonito y correcto?",
        opciones: [
          "Que cada quien le invente un apodo distinto.",
          "Que le pregunten su nombre y la llamen como ella se llama, porque su nombre es suyo.",
          "Que no la llamen de ninguna manera.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Sí! Tu nombre es un tesoro que te acompaña desde que naciste. Nadie te lo puede cambiar ni quitar.",
        retroFallo:
          "Casi. Tu nombre es tuyo y es muy especial: lo correcto es llamarte por tu propio nombre.",
        legal: {
          derecho: "Derecho a la identidad",
          ley: "CNA / Constitución / CRC",
          articulo: "CNA Art. 33; Const. Art. 45; CRC Art. 7-8",
        },
        cierreNarrativo:
          "Aprendiste que tu nombre es un tesoro. El escudo de Pax brilla más fuerte.",
      },
      {
        id: "nna-ninez-2",
        aspecto: "Integridad / protección",
        pistaThot:
          "Nadie debe pegarte ni hacerte daño. Si ves o sientes algo así, avisas a una persona mayor de confianza.",
        enunciado:
          "Un niño grande empuja y pega a los más pequeños en el recreo. Pax, con su balanza dorada, te pregunta: ¿qué haces?",
        opciones: [
          "Me quedo callado y dejo que siga.",
          "Le aviso a una persona mayor de confianza (profe, mamá, papá) para que ayuden.",
          "También empujo a alguien más pequeño.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Muy bien! Nadie debe pegarte ni hacerte daño. Pedir ayuda a una persona de confianza es ser valiente.",
        retroFallo:
          "Recuerda: nadie tiene derecho a lastimarte. Lo mejor es avisar a una persona mayor de confianza para que te proteja.",
        legal: {
          derecho: "Integridad personal / protección frente al maltrato",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 50, 73; Const. Art. 46.4; CRC Art. 19",
        },
        cierreNarrativo:
          "Pediste ayuda y protegiste a los más pequeños. Tu escudo crece.",
      },
      {
        id: "nna-ninez-3",
        aspecto: "Educación",
        pistaThot:
          "Aprender es un poder mágico, y todas las niñas y todos los niños tienen derecho a ir a la escuela.",
        enunciado:
          "Thot, el sabio, dice que aprender es un poder mágico. ¿Quién tiene derecho a ir a la escuela?",
        opciones: [
          "Solo los niños que tienen mucho dinero.",
          "Todos los niños y todas las niñas.",
          "Solo los niños, no las niñas.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Exacto! Todas las niñas y todos los niños tienen derecho a ir a la escuela y aprender.",
        retroFallo:
          "Mira otra vez: ir a la escuela es un derecho de TODOS los niños y todas las niñas, sin excepción.",
        legal: {
          derecho: "Derecho a la educación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 37; Const. Art. 45; CRC Art. 28",
        },
        cierreNarrativo:
          "Ahora sabes que todos pueden aprender. Tu escudo se ilumina.",
      },
      {
        id: "nna-ninez-4",
        aspecto: "Participación",
        pistaThot:
          "Tu opinión cuenta. Puedes decir lo que piensas, y los adultos deben escucharte.",
        enunciado:
          "En casa van a decidir el paseo del domingo. ¿Qué pueden hacer los niños?",
        opciones: [
          "Quedarse callados porque su opinión no importa.",
          "Decir lo que piensan; los grandes los escuchan y toman en cuenta su idea.",
          "Mandar ellos solos sin escuchar a nadie.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Sí! Tú puedes opinar, y los adultos deben escucharte. Tu voz cuenta.",
        retroFallo:
          "Tu opinión sí importa: tienes derecho a decir lo que piensas y a que te escuchen.",
        legal: {
          derecho: "Derecho a ser consultado / participación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 60; Const. Art. 45; CRC Art. 12",
        },
        cierreNarrativo:
          "Tu voz cuenta, y lo demostraste. Tu escudo late con fuerza.",
      },
      {
        id: "nna-ninez-5",
        aspecto: "Protección / interés superior",
        pistaThot:
          "Hay secretos que SÍ se cuentan: si algo te hace sentir mal o asustado, se lo dices a una persona de confianza.",
        enunciado:
          "Un adulto desconocido te dice un secreto que te hace sentir mal o asustado, y te pide que no lo cuentes a nadie. ¿Qué haces?",
        opciones: [
          "Guardo el secreto aunque me sienta mal.",
          "Se lo cuento a una persona mayor de confianza, porque hay secretos que SÍ se deben contar.",
          "Me voy con el desconocido.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Muy valiente! Cuando algo te hace sentir mal o asustado, siempre puedes contarlo a una persona de confianza. Eso es cuidarte.",
        retroFallo:
          "Importante: si un secreto te hace sentir mal o miedo, NO debes guardarlo. Cuéntaselo a una persona mayor de confianza.",
        legal: {
          derecho: "Interés superior y protección especial",
          ley: "CNA / Const.",
          articulo: "CNA Arts. 11, 73; Const. Arts. 44, 46.4",
        },
        cierreNarrativo:
          "Contaste lo que te hacía sentir mal. Eres valiente: tu escudo brilla al máximo.",
      },
    ],
  },

  // ===========================================================================
  // NIVEL 2 · ADOLESCENCIA (12-17) — "Tu identidad, tu voz" (sin ley en pantalla)
  // ===========================================================================
  {
    id: 2,
    slug: "adolescencia",
    nombre: "Adolescencia",
    edad: "12 a 17 años",
    tema: "Tu identidad, tu voz",
    cierrePax:
      "Lo lograste: descubriste que tu identidad, tu educación y tu voz son derechos que nadie puede quitarte. Sigue defendiéndolos con criterio.",
    acento: "var(--color-themis)", // Themis reta: distractores sutiles
    muestraLey: false,
    casos: [
      {
        id: "nna-adolescencia-1",
        aspecto: "Identidad cultural",
        pistaThot:
          "Tu idioma, tu cultura y tu origen son parte de quién eres. Nadie puede pedirte que los abandones para “encajar”.",
        enunciado:
          "Eres adolescente de un pueblo indígena. Un compañero te dice que “dejes de hablar tu idioma y de usar tu ropa para encajar”. ¿Qué dice tu derecho?",
        opciones: [
          "Debes abandonar tu idioma y cultura para encajar.",
          "Tienes derecho a conservar tu idioma, tu cultura y tu identidad; nadie puede obligarte a renunciar a ellos.",
          "Tu cultura solo vale en tu casa, no en público.",
        ],
        correcta: 1,
        retroAcierto:
          "Así es. Tu identidad cultural —tu idioma, tu origen, tus valores— es parte de quién eres y está protegida.",
        retroFallo:
          "Tu identidad cultural es tuya y nadie puede pedirte que la abandones para “encajar”. Es un derecho.",
        legal: {
          derecho: "Identidad e identidad cultural",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 33, 34; Const. Art. 45; CRC Art. 8",
        },
      },
      {
        id: "nna-adolescencia-2",
        aspecto: "Integridad sexual",
        pistaThot:
          "Esto nunca es tu culpa y no es un secreto que debas guardar. Tienes derecho a buscar ayuda de inmediato.",
        enunciado:
          "Un familiar mayor empieza a hacerte comentarios y contactos de tipo sexual y te dice que es “un secreto entre los dos”. Te sientes confundido/a. ¿Qué es lo correcto?",
        opciones: [
          "Guardarlo, porque te pidió que sea un secreto.",
          "Buscar de inmediato a una persona adulta de confianza o a una institución de ayuda; esto no es tu culpa y debe denunciarse.",
          "Pensar que diste tu permiso, así que ya no se puede hacer nada.",
        ],
        correcta: 1,
        retroAcierto:
          "Hiciste lo correcto al reconocerlo. Esto nunca es culpa tuya, y siempre tienes derecho a pedir ayuda y a que te protejan.",
        retroFallo:
          "Esto no es tu culpa y no es un secreto que debas guardar. Tienes derecho a buscar ayuda de inmediato; los adultos tienen el deber de denunciarlo.",
        legal: {
          derecho: "Integridad sexual; deber de denunciar",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 50, 68, 72; Const. Art. 46.4; CRC Art. 19",
        },
      },
      {
        id: "nna-adolescencia-3",
        aspecto: "Educación",
        pistaThot:
          "La educación es obligatoria hasta cierto nivel y gratuita hasta el bachillerato. Nadie debe truncarla.",
        enunciado:
          "Una compañera de 14 años va a dejar el colegio porque la familia dice que “ya aprendió suficiente”. ¿Qué dice su derecho?",
        opciones: [
          "A su edad ya puede dejar el colegio sin problema.",
          "Tiene derecho a continuar; la educación es obligatoria hasta cierto nivel y gratuita hasta el bachillerato, y nadie debe truncarla.",
          "La educación solo es obligatoria si la familia quiere.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. La permanencia en la educación es un derecho protegido: obligatoria hasta décimo de básica y gratuita hasta el bachillerato.",
        retroFallo:
          "Su derecho a la educación incluye continuar: es obligatoria hasta décimo año de básica y gratuita hasta el bachillerato.",
        legal: {
          derecho: "Educación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 37; Const. Art. 45; CRC Art. 28",
        },
      },
      {
        id: "nna-adolescencia-4",
        aspecto: "Participación",
        pistaThot:
          "En los asuntos que te afectan tienes derecho a ser consultado y a que tu opinión se valore según tu edad y madurez.",
        enunciado:
          "El colegio va a cambiar una regla que afecta a todos los estudiantes. ¿Qué te corresponde como adolescente?",
        opciones: [
          "Aceptar la regla sin más, porque los estudiantes no opinan.",
          "Tener derecho a ser consultado y a que tu opinión se tome en cuenta según tu edad y madurez.",
          "Imponer tú la regla sin escuchar a las autoridades.",
        ],
        correcta: 1,
        retroAcierto:
          "Exacto. Tienes derecho a ser escuchado en los asuntos que te afectan, y tu opinión cuenta según tu edad y madurez.",
        retroFallo:
          "Tu derecho a la participación significa que debes ser consultado en lo que te afecta y que tu opinión se tenga en cuenta.",
        legal: {
          derecho: "Ser consultado / participación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 60; Const. Art. 45; CRC Art. 12",
        },
      },
      {
        id: "nna-adolescencia-5",
        aspecto: "Interés superior",
        pistaThot:
          "Tu interés superior es la decisión que mejor realice tus derechos, y antes de aplicarla deben escuchar tu opinión.",
        enunciado:
          "Tus padres se están separando y discuten quién decide sobre tu vida. ¿Qué principio debe guiar a los adultos y al juez?",
        opciones: [
          "Lo que sea más cómodo para los adultos.",
          "Tu interés superior: la decisión que mejor realice tus derechos, escuchando antes tu opinión.",
          "Lo que decida el adulto que tenga más dinero.",
        ],
        correcta: 1,
        retroAcierto:
          "Así es. El interés superior obliga a decidir lo mejor para ti, y no pueden invocarlo sin escucharte primero.",
        retroFallo:
          "El principio que manda es tu interés superior: lo que mejor realice tus derechos, y nadie puede aplicarlo sin antes escuchar tu opinión.",
        legal: {
          derecho: "Interés superior",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 11; Const. Art. 44; CRC Art. 3",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 3 · ADULTOS JÓVENES (18-35) — se MUESTRA derecho + ley + artículo.
  // P4 y P5 marcadas como DILEMA.
  // ===========================================================================
  {
    id: 3,
    slug: "adultos-jovenes",
    nombre: "Adultos jóvenes",
    edad: "18 a 35 años",
    tema: "El derecho exacto",
    cierrePax:
      "Equilibrio logrado. Identificaste el derecho preciso de cada caso y conoces la norma —CNA, Constitución y CRC— que respalda a la niñez.",
    acento: "var(--color-primary)", // verde institucional
    muestraLey: true,
    casos: [
      {
        id: "nna-adultos-1",
        aspecto: "Identidad / identificación",
        pistaThot:
          "Identidad es nombre, nacionalidad y filiación. El Estado debe garantizar la inscripción ágil y gratuita.",
        enunciado:
          "Un recién nacido no fue inscrito y a los 4 años aún no tiene documento de identidad. ¿Qué derecho se vulnera?",
        opciones: [
          "Derecho a la intimidad personal.",
          "Derecho a la identidad y a la identificación (inscripción ágil y gratuita).",
          "Derecho a la protección de datos personales.",
          "Derecho a la educación.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Es el derecho a la identidad/identificación. El Estado debe garantizar inscripción ágil y gratuita.",
        retroFallo:
          "Es el derecho a la identidad e identificación, no la intimidad ni la protección de datos. Identidad = nombre, nacionalidad, filiación.",
        legal: {
          derecho: "Identidad e identificación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 33, 35; Const. Art. 45; CRC Arts. 7, 8",
        },
      },
      {
        id: "nna-adultos-2",
        aspecto: "Integridad / deber de denunciar",
        pistaThot:
          "Quien por su profesión conoce un caso de maltrato debe denunciarlo en 24 horas. No se exigen pruebas absolutas.",
        enunciado:
          "Eres docente y un estudiante te cuenta señales claras de maltrato en casa. ¿Qué te obliga la ley?",
        opciones: [
          "Esperar a tener pruebas absolutas antes de hacer nada.",
          "Denunciar dentro de las 24 horas siguientes ante fiscal, autoridad judicial/administrativa o Defensoría del Pueblo.",
          "Resolverlo internamente sin informar a ninguna autoridad.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Quien por su profesión conoce un caso de maltrato/abuso debe denunciarlo en 24 horas; además existe el deber de proteger.",
        retroFallo:
          "La ley impone denunciar en 24 horas y el deber de intervenir. No exige pruebas absolutas ni permite “resolverlo internamente”.",
        legal: {
          derecho: "Integridad; deber de denunciar",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 50, 72, 73; Const. Art. 46.4; CRC Art. 19",
        },
      },
      {
        id: "nna-adultos-3",
        aspecto: "Educación (acceso y permanencia)",
        pistaThot:
          "La educación garantiza acceso y permanencia: obligatoria hasta 10.º de básica y gratuita hasta el bachillerato.",
        enunciado:
          "Una institución quiere expulsar a una adolescente por estar embarazada. ¿Qué derecho protege la permanencia?",
        opciones: [
          "Derecho a la participación.",
          "Derecho a la educación: acceso y permanencia, obligatoria hasta 10.º de básica y gratuita hasta el bachillerato.",
          "Derecho a la identidad cultural.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. El derecho a la educación garantiza acceso y permanencia. La condición de embarazo no puede truncarla.",
        retroFallo:
          "Es el derecho a la educación, que garantiza la permanencia. No es participación ni identidad cultural.",
        legal: {
          derecho: "Educación (acceso y permanencia)",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 37; Const. Art. 45; CRC Art. 28",
        },
      },
      {
        id: "nna-adultos-4",
        aspecto: "Participación",
        dilema: true,
        pistaThot:
          "El niño tiene derecho a ser escuchado: su opinión se pondera según edad y madurez, pero no es vinculante ni se le obliga a opinar.",
        enunciado:
          "En un proceso judicial que decide con quién vivirá un niño de 10 años, ¿qué obliga la norma respecto a su voz?",
        opciones: [
          "El niño no participa; deciden solo los adultos.",
          "Tiene derecho a ser escuchado y a que su opinión se tenga en cuenta según su edad y madurez, sin presionarlo.",
          "Su opinión es vinculante y sustituye la decisión del juez.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Derecho a ser consultado: su opinión se valora según edad y madurez, pero no se le puede obligar a opinar.",
        retroFallo:
          "Tiene derecho a ser escuchado. No queda fuera, pero su opinión tampoco es vinculante: se pondera según edad y madurez.",
        legal: {
          derecho: "Ser consultado / participación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Art. 60; Const. Art. 45; CRC Art. 12",
        },
      },
      {
        id: "nna-adultos-5",
        aspecto: "Interés superior",
        dilema: true,
        pistaThot:
          "El interés superior del niño prevalece, pero no puede invocarse sin escuchar antes la opinión del adolescente.",
        enunciado:
          "Una autoridad administrativa debe decidir entre dos opciones que afectan a un adolescente. ¿Qué principio rige y qué condición tiene?",
        opciones: [
          "La eficiencia administrativa por encima de todo.",
          "El interés superior del niño: prevalece y no puede invocarse sin escuchar antes la opinión del adolescente.",
          "La autonomía de la voluntad de la institución.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Interés superior: sus derechos prevalecen y nadie puede invocar el principio sin escuchar primero al NNA.",
        retroFallo:
          "Rige el interés superior del niño, que además exige escuchar al NNA antes de aplicarlo.",
        legal: {
          derecho: "Interés superior",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 11, 12; Const. Art. 44; CRC Art. 3",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 4 · LIDERAZGO — todas DILEMA (distractor de derecho cercano); norma completa.
  // ===========================================================================
  {
    id: 4,
    slug: "liderazgo",
    nombre: "Liderazgo",
    edad: "Formación de liderazgo",
    tema: "El núcleo del derecho",
    cierrePax:
      "Maestría alcanzada. Supiste hallar el derecho-núcleo entre derechos que se confunden y jerarquizar sin fundirlos. Listo para liderar la defensa de la niñez.",
    acento: "var(--color-gold)", // dorado justicia: nivel experto
    muestraLey: true,
    casos: [
      {
        id: "nna-liderazgo-1",
        aspecto: "Identidad (cercano: intimidad / datos)",
        dilema: true,
        pistaThot:
          "Aunque haya roce con intimidad y datos, alterar nombre/filiación e identidad cultural toca el núcleo: la IDENTIDAD.",
        enunciado:
          "Un programa estatal publica un registro con fotos, nombres y origen étnico de niños en acogimiento, alterando además algunos apellidos. Distinga el derecho central afectado.",
        opciones: [
          "Intimidad personal y familiar (Const. Art. 66.20).",
          "Identidad: nombre, filiación e identidad cultural; el Estado debe preservarla y sancionar su alteración.",
          "Protección de datos personales (Const. Art. 66.19).",
          "Honor y buen nombre (Const. Art. 66.18).",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. El núcleo es la IDENTIDAD. Alterar apellidos vulnera su preservación. Intimidad y datos pueden coexistir, pero el núcleo es la identidad.",
        retroFallo:
          "Distinción fina: aunque hay roce con intimidad (66.20) y datos (66.19), el núcleo es la IDENTIDAD: se altera nombre/filiación e identidad cultural, que el Estado debe preservar.",
        legal: {
          derecho: "Identidad (núcleo); cercanos: intimidad, datos, honor",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 33, 34; Const. Art. 45; CRC Art. 8",
        },
      },
      {
        id: "nna-liderazgo-2",
        aspecto: "Integridad sexual (cercano: interés superior)",
        dilema: true,
        pistaThot:
          "El interés superior no autoriza demorar la denuncia: la exige. El “aparente consentimiento” es irrelevante ante el abuso sexual.",
        enunciado:
          "Como líder institucional detecta abuso sexual contra una adolescente, ocurrido “con su aparente consentimiento”. Un colega propone “esperar y evaluar el interés superior antes de denunciar”. ¿Qué es jurídicamente correcto?",
        opciones: [
          "Esperar y ponderar el interés superior antes de actuar.",
          "El “aparente consentimiento” es irrelevante: hay abuso sexual; existe deber de denunciar en 24 h y acciones imprescriptibles.",
          "Tratarlo solo como afectación al honor e imagen de la adolescente.",
          "Derivarlo como un tema de participación, escuchando primero si quiere denunciar.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. El abuso sexual se define aun con “aparente consentimiento”; hay deber de denunciar en 24 h y las acciones son imprescriptibles. El interés superior NO autoriza demorar la denuncia: la exige.",
        retroFallo:
          "El interés superior y la participación no se oponen al deber de denunciar. Hay abuso sexual, denuncia en 24 h y acción imprescriptible. El consentimiento aparente es irrelevante.",
        legal: {
          derecho: "Integridad sexual; deber de denunciar; imprescriptibilidad",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 50, 68, 72, 73; Const. Art. 46.4; CRC Art. 19",
        },
      },
      {
        id: "nna-liderazgo-3",
        aspecto: "Educación (cercano: no discriminación)",
        dilema: true,
        pistaThot:
          "La no discriminación refuerza el caso, pero el derecho-núcleo negado es la EDUCACIÓN: acceso, permanencia y atención prioritaria.",
        enunciado:
          "Una política escolar niega matrícula a niños con discapacidad “por falta de recursos”. ¿Cuál es el derecho-núcleo a invocar para garantizar acceso y permanencia?",
        opciones: [
          "Igualdad y no discriminación (Const. Art. 66.4) como único fundamento.",
          "Derecho a la educación, que incluye acceso y permanencia, con prioridad y propuestas flexibles para quien tiene discapacidad.",
          "Derecho a la participación social.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. El núcleo es la EDUCACIÓN con acceso y permanencia y atención prioritaria por discapacidad. La no discriminación es fundamento complementario.",
        retroFallo:
          "La no discriminación refuerza el caso, pero el derecho-núcleo negado es la EDUCACIÓN con acceso y permanencia, incluida la atención prioritaria por discapacidad.",
        legal: {
          derecho: "Educación (núcleo); cercano: igualdad/no discriminación",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 37, 42; Const. Arts. 45, 46.3; CRC Art. 28",
        },
      },
      {
        id: "nna-liderazgo-4",
        aspecto: "Participación (cercano: protección)",
        dilema: true,
        pistaThot:
          "Proteger no autoriza silenciar su voz. La participación es derecho autónomo y condición de validez del interés superior.",
        enunciado:
          "Un consejo cantonal diseña una política para adolescentes “para protegerlos mejor”, pero sin consultarles. Un técnico dice: “los protegemos, no necesitamos su opinión”. Distinga el error de derecho.",
        opciones: [
          "Es correcto: la protección reemplaza a la participación.",
          "Es un error: la participación (ser consultados) es un derecho autónomo y, además, condición de validez del interés superior.",
          "Solo procede consultar si los adolescentes lo solicitan formalmente.",
          "La consulta es facultativa porque ya hay medidas de protección.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Protección y participación son derechos distintos. Hay que consultarles, y el interés superior no puede invocarse sin escuchar al NNA. Proteger no autoriza silenciar su voz.",
        retroFallo:
          "Distinción fina: PROTECCIÓN (que otros lo cuiden) ≠ PARTICIPACIÓN (su voz). Hay que consultarles; no es facultativo.",
        legal: {
          derecho: "Participación (núcleo); cercano: protección/interés superior",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 60, 11; Const. Art. 45; CRC Art. 12",
        },
      },
      {
        id: "nna-liderazgo-5",
        aspecto: "Interés superior (cercano: prioridad absoluta)",
        dilema: true,
        pistaThot:
          "Los derechos del NNA prevalecen y tienen prioridad absoluta, con un límite: no se invocan contra norma expresa ni sin escuchar al NNA.",
        enunciado:
          "Ante un conflicto entre el derecho de un adolescente y el interés económico de un adulto, ¿qué establece el ordenamiento ecuatoriano y qué límite tiene el principio?",
        opciones: [
          "Se ponderan en igualdad de condiciones, sin preferencia.",
          "Los derechos del NNA prevalecen (interés superior y prioridad absoluta), pero el principio no puede invocarse contra norma expresa ni sin escuchar antes al NNA.",
          "Prevalece siempre el interés económico del adulto si demuestra mayor afectación patrimonial.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Los derechos del NNA prevalecen y tienen prioridad absoluta. Límite: no se invoca contra norma expresa ni sin escuchar al NNA.",
        retroFallo:
          "No es ponderación en igualdad ni preferencia patrimonial. Los derechos del NNA prevalecen, con el límite de no invocarse contra norma expresa ni sin escuchar al NNA.",
        legal: {
          derecho: "Interés superior y prioridad absoluta",
          ley: "CNA / Const. / CRC",
          articulo: "CNA Arts. 11, 12; Const. Art. 44; CRC Art. 3",
        },
      },
    ],
  },
];
