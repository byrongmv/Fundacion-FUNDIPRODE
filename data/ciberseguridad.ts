// =============================================================================
// Contenido del juego "El Juicio de Themis" — Categoría Ciberseguridad y datos
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// Estructura 5 × 4 × 5: 4 niveles × 5 casos = 20 preguntas.
// El contenido jurídico fue VALIDADO por jurista-ddhh. NO se modifica aquí.
//
// Regla crítica de graduación de lenguaje:
//   - Niñez (1) y Adolescencia (2): el campo `legal` es DATO INTERNO. Nunca se
//     renderiza al jugador (la UI lo ignora en estos niveles).
//   - Adultos jóvenes (3) y Liderazgo (4): SÍ se muestra derecho + ley + artículo.
// =============================================================================

export type NivelId = 1 | 2 | 3 | 4;

export interface Opcion {
  texto: string;
}

export interface Caso {
  /** id legible: categoria-nivel-N  (p. ej. datos-ninez-1) */
  id: string;
  /** Aspecto/sub-tema del caso (apps, redes, consentimiento, etc.) */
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

export const CATEGORIA = "Ciberseguridad y datos";

export const NIVELES: Nivel[] = [
  // ===========================================================================
  // NIVEL 1 · NIÑEZ (6-11) — "El escudo de Pax"  (sin ley en pantalla)
  // ===========================================================================
  {
    id: 1,
    slug: "ninez",
    nombre: "Niñez",
    edad: "6 a 11 años",
    tema: "El escudo de Pax",
    cierrePax:
      "¡Tu escudo brilla! Aprendiste a parar, preguntar y cuidar tus tesoros. Eres un guardián de la red.",
    acento: "var(--color-thot)", // Thot enseña: nivel introductorio
    muestraLey: false,
    casos: [
      {
        id: "datos-ninez-1",
        aspecto: "Apps y permisos",
        pistaThot:
          "Antes de tocar “aceptar”, mira qué te pide la app. Si pide cosas tuyas, primero preguntas a alguien grande de confianza.",
        enunciado:
          "Un juego nuevo en la tablet pide: “déjame ver siempre dónde estás y abrir tus fotos”. ¿Qué hace el héroe del escudo?",
        opciones: [
          "Aceptar todo rapidito para jugar ya.",
          "Parar y preguntarle a una persona grande de confianza antes de aceptar.",
          "Decir que sí a todo y no contarle a nadie.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Brillante! Activaste tu escudo. Tus fotos y el lugar donde estás son tu tesoro: primero preguntas a alguien de confianza.",
        retroFallo:
          "Cuidado. Un juego no necesita ver siempre dónde estás. Cuando algo te pida tus cosas, paras y preguntas a alguien grande de confianza.",
        legal: {
          derecho: "Protección de datos",
          ley: "Constitución / Reglamento LOPDP",
          articulo: "Const. 66.19 / Reglamento LOPDP Art. 19",
        },
      },
      {
        id: "datos-ninez-2",
        aspecto: "Redes y publicar",
        pistaThot:
          "Tus fotos son tuyas. Tu permiso es mágico: nadie las sube sin preguntarte primero.",
        enunciado:
          "Tu primo quiere subir una foto tuya en pijama para que la vean muchos. ¿Qué dice tu poder mágico?",
        opciones: [
          "“Pregúntame a mí primero, es mi foto.”",
          "“Súbela, da igual.”",
          "“Súbela y etiqueta dónde vivo.”",
        ],
        correcta: 0,
        retroAcierto: "¡Eso es! Tus fotos son tuyas. Nadie las sube sin tu permiso.",
        retroFallo: "Recuerda: es TU foto. Tú decides si se sube o no. Tu permiso es mágico.",
        legal: {
          derecho: "Datos personales e imagen",
          ley: "Constitución",
          articulo: "Const. 66.19 / 66.18",
        },
      },
      {
        id: "datos-ninez-3",
        aspecto: "Consentimiento y contraseñas",
        pistaThot:
          "Una contraseña es una llave secreta. Solo la conoce tu familia de confianza, nadie más.",
        enunciado:
          "Un amigo dice: “Dame tu contraseña secreta del juego, ¡somos amigos!”",
        opciones: [
          "Dársela porque es tu amigo.",
          "Guardar tu contraseña como un secreto: solo la sabe tu familia de confianza.",
          "Escribirla en el cuaderno de todos.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Genial! La contraseña es una llave secreta. Ni a los amigos se les regala.",
        retroFallo:
          "Las contraseñas son llaves secretas. Solo las comparte tu familia de confianza, nadie más.",
        legal: {
          derecho: "Protección de datos",
          ley: "Constitución",
          articulo: "Const. 66.19",
        },
      },
      {
        id: "datos-ninez-4",
        aspecto: "Datos sensibles / salud",
        pistaThot:
          "Lo de tu salud y tus creencias es súper personal. No se cuenta a una página por un premio.",
        enunciado:
          "Una página pregunta: “¿Qué enfermedad tienes? ¿A qué iglesia vas?” para darte un premio.",
        opciones: [
          "Contar todo por el premio.",
          "No contar esas cosas tan personales y avisar a una persona grande.",
          "Inventar y seguir jugando.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Muy bien! Lo de tu salud y tus creencias es súper personal. No se cuenta a páginas por un premio.",
        retroFallo:
          "Tu salud y tus creencias son cosas muy personales. No se le cuentan a una página. Avisa a alguien de confianza.",
        legal: {
          derecho: "Datos sensibles",
          ley: "LOPDP / Reglamento LOPDP",
          articulo: "LOPDP Art. 25.a / Reglamento Art. 19",
        },
      },
      {
        id: "datos-ninez-5",
        aspecto: "Terceros / extraños",
        pistaThot:
          "A un desconocido nunca le das tu dirección ni tus fotos. Cierras el chat y avisas.",
        enunciado:
          "Un desconocido en un chat dice: “Mándame tu dirección y una foto y te mando regalos.”",
        opciones: [
          "Mandarle la dirección y la foto.",
          "No mandar nada, cerrar el chat y avisar a una persona de confianza.",
          "Mandar solo la foto.",
        ],
        correcta: 1,
        retroAcierto:
          "¡Escudo activado! A un desconocido nunca le das tu dirección ni tus fotos. Avisaste, eso es ser valiente.",
        retroFallo:
          "Stop. A un desconocido nunca le das tu dirección ni tus fotos. Cierra el chat y avisa a alguien de confianza.",
        legal: {
          derecho: "Protección de datos frente a terceros",
          ley: "Constitución",
          articulo: "Const. 66.19",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 2 · ADOLESCENCIA (12-17) — "Tu decisión, tus datos"  (sin ley en pantalla)
  // ===========================================================================
  {
    id: 2,
    slug: "adolescencia",
    nombre: "Adolescencia",
    edad: "12 a 17 años",
    tema: "Tu decisión, tus datos",
    cierrePax:
      "Lo lograste: aprendiste que tú controlas qué datos entregas y que tu permiso vale. Sigue decidiendo con cabeza.",
    acento: "var(--color-themis)", // Themis reta: distractores sutiles
    muestraLey: false,
    casos: [
      {
        id: "datos-adolescencia-1",
        aspecto: "Apps y permisos",
        pistaThot:
          "Tú decides qué datos entrega tu teléfono. Si un permiso no tiene sentido para lo que hace la app, lo niegas.",
        enunciado:
          "App de linterna pide contactos, micrófono y ubicación todo el tiempo. ¿Lo más sensato?",
        opciones: [
          "Aceptar: si lo pide, lo necesitará.",
          "Revisar los permisos y negar los que no tienen que ver con la función (una linterna no necesita tus contactos).",
          "Aceptar y desactivarlo “después”.",
          "Aceptar solo la ubicación, que “no es nada”.",
        ],
        correcta: 1,
        retroAcierto:
          "Exacto. Tú decides qué datos entrega tu teléfono. Si un permiso no tiene sentido para lo que hace la app, lo niegas.",
        retroFallo:
          "Una linterna no necesita tus contactos ni tu ubicación. Pedir más datos de los necesarios es una señal de alerta: tú controlas qué entregas.",
        legal: {
          derecho: "Protección de datos (minimización)",
          ley: "Constitución",
          articulo: "Const. 66.19",
        },
      },
      {
        id: "datos-adolescencia-2",
        aspecto: "Redes y reputación",
        pistaThot:
          "Usar la cara de alguien para burla, aunque sea “broma” o “privado”, daña su nombre y usa su imagen sin permiso.",
        enunciado:
          "El grupo quiere subir un video burlándose de un compañero, con su cara visible, “de broma”.",
        opciones: [
          "Subirlo: es solo una broma.",
          "No subirlo: usar su cara para burla sin permiso afecta su buen nombre y sus datos.",
          "Subirlo sin etiquetar su nombre.",
          "Subirlo en privado a 30 personas, “que no cuenta”.",
        ],
        correcta: 1,
        retroAcierto:
          "Bien visto. Usar la imagen de alguien para humillarlo, aunque sea “en broma”, daña su nombre y no respeta sus datos. Compartirlo a “solo 30” sigue siendo difundir.",
        retroFallo:
          "Aunque sea “broma” o “privado”, publicar la cara de alguien para burla daña su reputación y usa su imagen sin permiso. El número de personas no lo hace correcto.",
        legal: {
          derecho: "Honor y protección de datos",
          ley: "Constitución",
          articulo: "Const. 66.18 (honor) + 66.19 (datos)",
        },
      },
      {
        id: "datos-adolescencia-3",
        aspecto: "Consentimiento / edad",
        pistaThot:
          "Desde los 15 puedes dar tú mismo el permiso sobre tus datos, si te lo explican claro, y puedes retirarlo cuando quieras.",
        enunciado:
          "Tienes 15 años. Una red social pide permiso para usar tus datos y te explica claro para qué. ¿Quién decide?",
        opciones: [
          "Solo tus padres hasta los 18.",
          "Tú ya puedes dar tu propio permiso a los 15, si te explican claro; y puedes retirarlo cuando quieras.",
          "Nadie necesita permiso, los datos son de la app.",
          "El permiso lo da la app sola.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Desde los 15 puedes dar tú mismo el permiso sobre tus datos, siempre que te lo expliquen claro. Y lo más importante: puedes retirarlo cuando quieras.",
        retroFallo:
          "Ojo: a partir de los 15 el permiso sobre tus datos lo puedes dar tú, no solo tus padres, siempre que te lo expliquen en lenguaje claro, y puedes retirarlo cuando quieras.",
        legal: {
          derecho: "Consentimiento de adolescentes",
          ley: "Reglamento LOPDP",
          articulo: "Reglamento LOPDP Art. 19",
        },
      },
      {
        id: "datos-adolescencia-4",
        aspecto: "Datos sensibles",
        pistaThot:
          "Orientación, creencias y salud son datos especialmente delicados. Un test “divertido” no es razón para entregarlos.",
        enunciado:
          "Encuesta “divertida” pide tu orientación sexual, religión y si tomas medicamentos, a cambio de saber “qué personaje eres”.",
        opciones: [
          "Responder: es solo un test.",
          "No responder: orientación, religión y salud son datos muy delicados que no se entregan por un test.",
          "Responder solo lo de la religión.",
          "Responder con datos falsos para ver el resultado.",
        ],
        correcta: 1,
        retroAcierto:
          "Bien. Tu orientación, tus creencias y tu salud son datos especialmente delicados. Un test “divertido” no es razón para entregarlos.",
        retroFallo:
          "Cuidado: orientación, creencias y salud son datos especialmente protegidos. Un test de internet no debería pedírtelos, y tú no tienes por qué darlos.",
        legal: {
          derecho: "Datos sensibles",
          ley: "LOPDP",
          articulo: "LOPDP Art. 25.a",
        },
      },
      {
        id: "datos-adolescencia-5",
        aspecto: "Huella / terceros",
        pistaThot:
          "Tu publicación deja huella tuya y de otros. La cara y la ubicación de tus amigos también son datos de ellos.",
        enunciado:
          "Subes fotos de vacaciones con ubicación activada y etiquetas a tres amigos sin preguntarles.",
        opciones: [
          "Está bien: son mis fotos y mi cuenta.",
          "Mejor pregunto a mis amigos antes de etiquetarlos y quito la ubicación exacta: esos datos también son de ellos y dejan huella.",
          "Solo quito la ubicación, etiquetar da igual.",
          "Subo todo, ya lo borro si reclaman.",
        ],
        correcta: 1,
        retroAcierto:
          "Muy bien. Tu publicación deja huella tuya y de otros. Etiquetar y geolocalizar a tus amigos comparte datos que no son solo tuyos.",
        retroFallo:
          "Tu cuenta, pero los datos de tus amigos (su cara, dónde están) son de ellos. Pregunta antes de etiquetar y evita publicar la ubicación exacta.",
        legal: {
          derecho: "Protección de datos de terceros",
          ley: "Constitución",
          articulo: "Const. 66.19",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 3 · ADULTOS JÓVENES (18-35) — se MUESTRA derecho + ley + artículo.
  // P4 y P5 marcadas como DILEMA suave.
  // ===========================================================================
  {
    id: 3,
    slug: "adultos-jovenes",
    nombre: "Adultos jóvenes",
    edad: "18 a 35 años",
    tema: "El peso del derecho",
    cierrePax:
      "Equilibrio logrado. Distinguiste el derecho exacto en cada caso y conoces la norma que te respalda.",
    acento: "var(--color-primary)", // verde institucional
    muestraLey: true,
    casos: [
      {
        id: "datos-adultos-1",
        aspecto: "Apps / finalidad",
        pistaThot:
          "Aceptar términos no anula tu protección de datos: la recolección debe ser proporcional al fin del servicio.",
        enunciado:
          "App de delivery exige micrófono y galería completa “para mejorar el servicio”. ¿Qué derecho y qué corresponde?",
        opciones: [
          "Es libertad de contratación: si aceptas, no hay nada que objetar.",
          "Es protección de datos personales: la recolección debe ser proporcional a la finalidad; puedes negar permisos no justificados.",
          "Es intimidad del domicilio.",
          "No hay derecho en juego: los permisos son técnicos.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Está en juego la protección de datos personales: los datos solo pueden recolectarse para fines legítimos y proporcionales. Pedir micrófono y galería completa para un delivery excede la finalidad.",
        retroFallo:
          "Aceptar términos no anula tu protección de datos. La recolección debe ser proporcional al fin del servicio.",
        legal: {
          derecho: "Protección de datos personales (finalidad / minimización)",
          ley: "Constitución · LOPDP",
          articulo: "Const. Art. 66 num. 19; LOPDP (finalidad/minimización)",
        },
      },
      {
        id: "datos-adultos-2",
        aspecto: "Difusión sin consentimiento",
        pistaThot:
          "Que tú recibas una captura no te autoriza a difundir los datos y la conversación de otra persona.",
        enunciado:
          "Alguien comparte en un grupo capturas de la conversación privada de otra persona, con nombre y foto, para criticarla.",
        opciones: [
          "Es válido: las capturas son del que las recibió.",
          "Vulnera la protección de datos y la intimidad del afectado: difundir sus datos y su conversación sin consentimiento no es lícito.",
          "Solo sería problema si la información fuera falsa (honor).",
          "Es libertad de expresión, sin límites.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Difundir datos personales y comunicaciones privadas de un tercero sin su consentimiento vulnera su protección de datos e intimidad.",
        retroFallo:
          "Que tú recibas una captura no te autoriza a difundir los datos y la conversación de otra persona.",
        legal: {
          derecho: "Protección de datos e intimidad",
          ley: "Constitución",
          articulo: "Const. Art. 66 num. 19 (datos) y num. 20 (intimidad)",
        },
      },
      {
        id: "datos-adultos-3",
        aspecto: "Consentimiento / requisitos",
        pistaThot:
          "El consentimiento válido es libre, específico, informado e inequívoco. El silencio o una casilla premarcada no lo son.",
        enunciado:
          "Una plataforma marca por defecto la casilla “acepto compartir mis datos con socios comerciales”. ¿Es válido ese consentimiento?",
        opciones: [
          "Sí, porque está en los términos.",
          "No: el consentimiento debe ser libre, específico, informado e inequívoco; una casilla premarcada no es válida.",
          "Sí, mientras puedas darte de baja luego.",
          "Es indiferente: tus datos ya son públicos.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. El consentimiento válido es libre, específico, informado e inequívoco; el silencio o las casillas premarcadas no lo son.",
        retroFallo:
          "Una casilla ya marcada no es consentimiento válido: debe ser libre, específico, informado e inequívoco.",
        legal: {
          derecho: "Consentimiento informado",
          ley: "Constitución · LOPDP",
          articulo: "Const. Art. 66 num. 19; LOPDP (consentimiento)",
        },
      },
      {
        id: "datos-adultos-4",
        aspecto: "Datos sensibles",
        dilema: true,
        pistaThot:
          "Salud, religión y postura política no son datos comunes: son categorías especiales con protección reforzada.",
        enunciado:
          "Un empleador pide a los postulantes declarar en el formulario su estado de salud, religión y afiliación política.",
        opciones: [
          "Es lícito: información para selección.",
          "Son categorías especiales (datos sensibles): su tratamiento está prohibido salvo causales legales y consentimiento explícito; no pueden exigirse así.",
          "Solo la salud puede pedirse.",
          "Es un asunto de honor, no de datos.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Salud, religión y postura política son datos sensibles, categoría especial con protección reforzada; no pueden exigirse sin base legal y consentimiento explícito.",
        retroFallo:
          "Salud, religión y postura política son datos sensibles, no datos comunes: su tratamiento está prohibido salvo causales y consentimiento explícito.",
        legal: {
          derecho: "Datos sensibles (categorías especiales)",
          ley: "LOPDP · Constitución",
          articulo:
            "LOPDP Art. 25 (categorías especiales) y Art. 26 (régimen); Const. Art. 66 num. 11",
        },
      },
      {
        id: "datos-adultos-5",
        aspecto: "Habeas data",
        dilema: true,
        pistaThot:
          "Internet no anula tus derechos: puedes pedir rectificación o eliminación y, si no responden, plantear habeas data.",
        enunciado:
          "Un sitio publica un dato tuyo antiguo, inexacto y no pertinente; pides corrección/eliminación y no responden.",
        opciones: [
          "No hay nada que hacer: lo de internet es permanente.",
          "Puedes exigir acceso, rectificación, actualización o eliminación, y si no atienden, acudir al habeas data.",
          "Solo puedes pedir dinero por daño moral.",
          "Tendrías que demandar por difamación únicamente.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Tienes derecho a decidir sobre tus datos (acceso, rectificación, actualización, eliminación). Si no atienden, procede el habeas data.",
        retroFallo:
          "Internet no anula tus derechos: puedes pedir rectificación o eliminación y, si no responden, plantear habeas data.",
        legal: {
          derecho: "Derechos del titular y habeas data",
          ley: "Constitución · LOPDP",
          articulo:
            "Const. Art. 66 num. 19 y Art. 92 (habeas data); LOPDP (derechos del titular)",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 4 · LIDERAZGO — todas DILEMA; norma completa.
  // ===========================================================================
  {
    id: 4,
    slug: "liderazgo",
    nombre: "Liderazgo",
    edad: "Formación de liderazgo",
    tema: "El núcleo del derecho",
    cierrePax:
      "Maestría alcanzada. Supiste hallar el núcleo entre derechos que se confunden y jerarquizar sin fundirlos. Listo para liderar.",
    acento: "var(--color-gold)", // dorado justicia: nivel experto
    muestraLey: true,
    casos: [
      {
        id: "datos-liderazgo-1",
        aspecto: "Datos biométricos",
        dilema: true,
        pistaThot:
          "La cara evoca “imagen” o “intimidad”, pero tratada por un sistema es un dato biométrico: cae en protección de datos.",
        enunciado:
          "App de bienestar laboral implementa reconocimiento facial para asistencia y guarda plantillas faciales. ¿Encuadre correcto?",
        opciones: [
          "Es intimidad personal (66.20): basta avisar.",
          "Es protección de datos personales, y además dato sensible/biométrico: requiere base de licitud reforzada, evaluación de impacto y consentimiento explícito o causa legal.",
          "Es honor e imagen (66.18).",
          "Es libre desarrollo de la personalidad (66.5).",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Aunque la cara evoca “imagen” o “intimidad”, el núcleo es protección de datos: hay tratamiento de un dato biométrico, sujeto a régimen reforzado.",
        retroFallo:
          "El distractor “intimidad/honor” es el error típico. La cara, como dato biométrico tratado por un sistema, cae en protección de datos y categorías especiales.",
        legal: {
          derecho: "Protección de datos · dato biométrico (categoría especial)",
          ley: "Constitución · LOPDP",
          articulo: "Const. Art. 66 num. 19; LOPDP Art. 25 y Art. 26",
        },
      },
      {
        id: "datos-liderazgo-2",
        aspecto: "Concurrencia de derechos",
        dilema: true,
        pistaThot:
          "El error es quedarse con un solo derecho. Aquí hay tres autónomos: hay que jerarquizar el núcleo sin fundirlos.",
        enunciado:
          "Se difunde sin permiso una imagen íntima de una persona, con su nombre, generando burlas. ¿Núcleo y concurrentes?",
        opciones: [
          "Núcleo honor (66.18); los demás no aplican.",
          "Núcleo intimidad (66.20), concurriendo protección de datos (66.19) y honor (66.18); puede configurar delito.",
          "Núcleo protección de datos (66.19) únicamente.",
          "Núcleo secreto de correspondencia (66.21) únicamente.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. El núcleo es la intimidad (66.20); concurren datos (66.19) y honor (66.18). La precisión está en jerarquizar el núcleo sin fundir los tres.",
        retroFallo:
          "El error es quedarse con uno solo. Hay tres derechos autónomos: núcleo intimidad (66.20), con datos (66.19) y honor (66.18) concurrentes.",
        legal: {
          derecho: "Intimidad (núcleo), datos y honor (concurrentes)",
          ley: "Constitución",
          articulo:
            "Const. Art. 66 num. 20, 19 y 18; COIP Art. 178 (violación a la intimidad), por difusión sin consentimiento",
        },
      },
      {
        id: "datos-liderazgo-3",
        aspecto: "Consentimiento por edad",
        dilema: true,
        pistaThot:
          "La regla de los 15 no cubre datos sensibles ni decisiones automatizadas: esos siempre exigen al representante.",
        enunciado:
          "Plataforma educativa recoge datos de estudiantes. ¿Régimen de consentimiento por edad?",
        opciones: [
          "Hasta los 18 siempre consiente el representante.",
          "Menores de 15: consiente el representante legal. Desde 15: el adolescente puede consentir él mismo (revocable); pero datos sensibles y decisiones automatizadas de cualquier menor exigen consentimiento expreso del representante.",
          "Desde los 12 el adolescente consiente todo, incluidos sensibles.",
          "El consentimiento de menores no es exigible si el fin es educativo.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. La regla de los 15 no cubre datos sensibles ni decisiones automatizadas, que siempre requieren al representante; y el representante no revoca lo que el adolescente consintió válidamente.",
        retroFallo:
          "Dos matices: desde los 15 el adolescente consiente y es revocable; pero datos sensibles y decisiones automatizadas de cualquier menor exigen al representante.",
        legal: {
          derecho: "Consentimiento de menores por edad",
          ley: "Reglamento General a la LOPDP · Constitución",
          articulo: "Reglamento General a la LOPDP Art. 19 y Art. 20; Const. Art. 44",
        },
      },
      {
        id: "datos-liderazgo-4",
        aspecto: "Brecha de seguridad",
        dilema: true,
        pistaThot:
          "Silenciar una brecha es incorrecto. Ante riesgo a derechos se notifica a la autoridad competente; los datos de salud agravan el deber.",
        enunciado:
          "Tu organización sufre una vulneración que expone datos de salud de usuarios. ¿Actuación correcta?",
        opciones: [
          "No notificar para evitar daño reputacional; reforzar en silencio.",
          "Notificar a la Autoridad de Protección de Datos Personales y a ARCOTEL cuando haya riesgo a derechos, y al titular cuando el riesgo sea para sus derechos; los datos de salud agravan el riesgo.",
          "Notificar solo a los usuarios, no a la autoridad.",
          "Basta notificar a la Superintendencia de Competencia Económica.",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. La brecha con riesgo para derechos se notifica a la Autoridad de Protección de Datos Personales y a ARCOTEL, y al titular según el riesgo; los datos de salud (categoría especial) intensifican el deber.",
        retroFallo:
          "Silenciar la brecha es incorrecto. Se notifica a la Autoridad de Protección de Datos Personales y a ARCOTEL ante riesgo a derechos; la Superintendencia de Competencia Económica no es la autoridad aquí.",
        legal: {
          derecho: "Notificación de brechas (datos de salud = especial)",
          ley: "LOPDP · Reglamento LOPDP",
          articulo:
            "LOPDP Art. 25 (salud = categoría especial); LOPDP Art. 43 (notificación a la Autoridad y ARCOTEL, término de 5 días) y Art. 46 (notificación al titular, término de 3 días); Reglamento LOPDP Art. 24",
        },
      },
      {
        id: "datos-liderazgo-5",
        aspecto: "Transferencia a terceros",
        dilema: true,
        pistaThot:
          "Los datos no son un activo de libre cesión: el titular conserva el control, y la transferencia internacional añade requisitos.",
        enunciado:
          "Tu empresa quiere transferir la base de clientes a un proveedor de marketing en otro país. ¿Qué exige el marco?",
        opciones: [
          "Nada especial: los datos son activo de la empresa y puede cederlos.",
          "La transferencia/comunicación a terceros requiere base de legitimidad y consentimiento informado del titular (revocable); las transferencias internacionales tienen condiciones adicionales de protección adecuada.",
          "Solo avisar al titular después de la cesión.",
          "Es un tema de honor y buen nombre de la empresa (66.18).",
        ],
        correcta: 1,
        retroAcierto:
          "Correcto. Ceder datos a un tercero exige base de legitimidad y consentimiento informado y revocable; la transferencia internacional añade requisitos de protección adecuada.",
        retroFallo:
          "Los datos no son un activo de libre cesión: el titular conserva el control; hay reglas reforzadas para transferencia internacional.",
        legal: {
          derecho: "Comunicación a terceros y transferencias internacionales",
          ley: "Constitución · LOPDP",
          articulo:
            "Const. Art. 66 num. 19; LOPDP Art. 33 (comunicación a terceros) y Arts. 55-56 (transferencia o comunicación internacional / nivel adecuado de protección)",
        },
      },
    ],
  },
];
