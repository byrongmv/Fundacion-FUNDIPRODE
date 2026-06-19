// =============================================================================
// Contenido del juego "Ruta de la Justicia" — Categoría Mecanismos de protección
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// Estructura 5 × 4 × 5: 4 niveles × 5 casos = 20 preguntas.
//
// MECÁNICA "Doble decisión + tablero de instituciones" (Opción C). Mismo motor
// Tribunal/HUD de los juegos hermanos, REUTILIZANDO el patrón de doble decisión
// del juego ambiental ("¿De quién es este derecho?"), adaptado así:
//
//   TOQUE 1: ¿Qué MECANISMO / acción corresponde?  (botones-opción)
//   TOQUE 2: ¿A qué INSTITUCIÓN acudo?             (N cartas, 2 a 4, una correcta)
//   El acierto exige ACERTAR LOS DOS.
//   Acto 3: THEMIS (no Pax) cierra y dicta la RUTA: por qué ese mecanismo y por
//           qué esa institución (rol de Themis: reta / sentencia).
//
// EXTENSIÓN CLAVE respecto al ambiental: el segundo toque soporta N cartas
// (2 a 4) con UNA marcada como correcta. En el modelo, `institucionCartas` es un
// array y `institucionCorrecta` es su índice (0-based).
//
// Graduación por nivel:
//   - N1 Niñez (6-11): SOLO UN TOQUE, puesto en la INSTITUCIÓN / persona de
//     confianza ("¿a quién pido ayuda?"), NO en el mecanismo jurídico. El toque
//     de mecanismo se apaga (`soloInstitucion: true`). 2-3 cartas, bien vs mal,
//     SIN leyes, con `cierreNarrativo` dorado.
//   - N2 Adolescencia (12-17): ambos toques; mecanismo en lenguaje natural
//     (3 opciones); institución 2-3 cartas; sin ley en pantalla.
//   - N3 Adultos jóvenes (18-35): ambos toques; mecanismo (4 opciones) +
//     artículo VISIBLE; institución = 4 cartas vecinas. muestraLey: true.
//   - N4 Liderazgo: dilemas (`dilema: true`, balanza en tensión), casos límite,
//     norma fina; ambos toques; institución hasta 4 cartas.
//
// Regla de graduación del lenguaje (igual que los juegos hermanos):
//   - Niñez (1) y Adolescencia (2): el campo `legal` es DATO INTERNO; la UI NO
//     lo renderiza (nivel.muestraLey = false).
//   - Adultos jóvenes (3) y Liderazgo (4): SÍ se muestra derecho + ley + artículo.
//
// BLOQUEO PREMIUM: Nivel 1 (Niñez) LIBRE; niveles 2, 3 y 4 PREMIUM (`premium`).
//
// CONTENIDO JURÍDICO validado por jurista-ddhh contra la biblioteca local
// (Constitución del Ecuador, LOGJCC, COIP, CNA). NO se modifica aquí.
//
// PENDIENTES JURÍDICOS A RECONFIRMAR EN EL REGISTRO OFICIAL [VERIFICAR EN R.O.]:
//   * Numeración exacta del COIP para delitos digitales / difusión de imágenes
//     sin consentimiento (caso 2.1): VERIFICAR el/los artículo(s) vigentes.
//   * Rangos exactos de las subsecciones de la LOGJCC citadas por mecanismo
//     (26-33, 39-42, 43-46, 47-48, 49-51, 52-57, 58-66): reconfirmar literal.
//   * Estructura orgánica vigente de DINAPEN y de ECU911 (denominación y base
//     normativa actual): reconfirmar antes de publicar.
// =============================================================================

export type NivelId = 1 | 2 | 3 | 4;

/**
 * Carta del segundo toque ("¿a qué institución acudo?"). Ahora son N cartas
 * (2 a 4). El componente resuelve `icono` (nombre lucide-react) a su componente.
 */
export interface InstitucionCarta {
  /** Etiqueta visible de la carta (p. ej. "Defensoría del Pueblo"). */
  titulo: string;
  /** Subtítulo breve que ayuda a distinguir las cartas (qué hace / cuándo). */
  subtitulo: string;
  /** Nombre del ícono lucide-react (Scale | Gavel | Building2 | ...). */
  icono: string;
}

export interface Caso {
  /** id legible: mecanismos-nivel-N  (p. ej. mecanismos-ninez-1) */
  id: string;
  /** Aspecto / sub-tema del caso (mecanismo o situación). */
  aspecto: string;
  /** Pista breve que ENSEÑA Thot (acto 1, plegable). */
  pistaThot: string;
  /** Enunciado del caso que se reta en el acto 2. */
  enunciado: string;

  // --- Primer toque: ¿qué mecanismo / acción? ---
  /**
   * Opciones del primer toque. En N1 (`soloInstitucion`) NO se usa: el único
   * toque del nivel es el de institución/ayudante.
   */
  opciones: string[];
  /** índice (0-based) del mecanismo correcto. (Ignorado si soloInstitucion.) */
  correcta: number;

  // --- Segundo toque: ¿a qué institución acudo? (N cartas, 2 a 4) ---
  /** Las N cartas de institución que se muestran (2 a 4). */
  institucionCartas: InstitucionCarta[];
  /** índice (0-based) de la carta de institución correcta. */
  institucionCorrecta: number;
  /**
   * Explicación de Themis (Acto 3) de POR QUÉ esa institución (y no las otras):
   * el corazón de la RUTA. Se muestra siempre que haya segundo toque.
   */
  institucionExplica: string;

  /**
   * Si true, en este caso SOLO se juega el toque de INSTITUCIÓN/ayudante
   * (el toque de mecanismo se apaga). Lo usan todos los casos de Niñez (N1):
   * la pregunta es "¿a quién pido ayuda?", no el mecanismo jurídico.
   */
  soloInstitucion?: boolean;

  // --- Retroalimentación del primer toque (mecanismo). En N1 se usa para el
  //     único toque (institución/ayudante). ---
  retroAcierto: string;
  retroFallo: string;

  /**
   * Fundamento legal. DATO INTERNO en niveles 1 y 2 (no se renderiza).
   * Visible solo en niveles 3 y 4 (nivel.muestraLey).
   */
  legal: {
    mecanismo: string;
    ley: string;
    articulo: string;
  };
  /** true = caso planteado como DILEMA (núcleo en tensión; balanza tensa). */
  dilema?: boolean;
  /**
   * Sello narrativo cálido. SOLO en los casos de Niñez (nivel 1). Si existe, se
   * muestra en el Acto 3 tras acertar, como línea dorada destacada.
   */
  cierreNarrativo?: string;
}

export interface Nivel {
  id: NivelId;
  slug: string;
  nombre: string;
  edad: string;
  /** Título temático del nivel. */
  tema: string;
  /** Mensaje de cierre que da Themis al completar los 5 casos. */
  cierreThemis: string;
  /** Color del nivel (acento), tomado de la paleta de marca. */
  acento: string;
  /** ¿Se muestra el bloque de fundamento legal en este nivel? (N3/N4). */
  muestraLey: boolean;
  /** true = nivel bloqueado tras paywall Premium (Nivel 1 libre; 2-4 Premium). */
  premium?: boolean;
  casos: Caso[];
}

export const CATEGORIA = "Mecanismos de protección";

// -----------------------------------------------------------------------------
// Cartas de institución reutilizables. Se componen por caso variando el
// subtítulo según la situación. El componente resuelve el ícono.
// -----------------------------------------------------------------------------
const C = (
  titulo: string,
  subtitulo: string,
  icono: string
): InstitucionCarta => ({ titulo, subtitulo, icono });

export const NIVELES: Nivel[] = [
  // ===========================================================================
  // NIVEL 1 · NIÑEZ (6-11) — "¿A quién pido ayuda?".
  // LIBRE · SOLO toque de institución/ayudante · sin ley en pantalla · con
  // cierreNarrativo. El toque de mecanismo está apagado (soloInstitucion).
  // ===========================================================================
  {
    id: 1,
    slug: "ninez",
    nombre: "Niñez",
    edad: "6 a 11 años",
    tema: "¿A quién pido ayuda?",
    cierreThemis:
      "¡Lo lograste! Aprendiste lo más importante: cuando algo no está bien, siempre hay personas y lugares que te protegen. Pedir ayuda con valentía es de héroes y heroínas. Tu insignia de la justicia brilla con fuerza.",
    acento: "var(--color-thot)", // Thot enseña: nivel introductorio
    muestraLey: false,
    premium: false,
    casos: [
      {
        id: "mecanismos-ninez-1",
        aspecto: "Pedir ayuda en una emergencia",
        pistaThot:
          "Si un adulto desconocido te molesta, busca ayuda rápido: grita, corre hacia una persona de confianza o pide que llamen a la emergencia (911). No es tu culpa.",
        enunciado:
          "En el parque, un adulto desconocido empieza a molestar a Lucas y no lo deja en paz. ¿A quién debe pedir ayuda?",
        opciones: [],
        correcta: 0,
        institucionCartas: [
          C(
            "Una persona de confianza o el 911",
            "Un adulto que lo cuida, o llamar a la emergencia.",
            "Phone"
          ),
          C(
            "Nadie, mejor quedarse callado",
            "Aguantar solo y no contar nada.",
            "XCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Lo correcto es buscar ayuda rápido: una persona de confianza o el 911. Pedir ayuda es valiente y no es tu culpa que un adulto te moleste.",
        retroAcierto:
          "¡Muy bien! Buscar ayuda rápido es valiente. Una persona de confianza o el 911 te protegen.",
        retroFallo:
          "Recuerda: nunca te quedes solo con el miedo. Pide ayuda a una persona de confianza o al 911.",
        legal: {
          mecanismo: "Ayuda y protección de la niñez",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Art. 206",
        },
        cierreNarrativo:
          "Pediste ayuda como un verdadero guardián. Tu insignia de la justicia brilla más fuerte. ✦",
      },
      {
        id: "mecanismos-ninez-2",
        aspecto: "Contarlo en la escuela",
        pistaThot:
          "Si en la escuela te molestan mucho o te hacen sentir mal, cuéntaselo a un maestro o a una autoridad de la escuela. Contar lo que pasa te protege.",
        enunciado:
          "A Sofía la molestan mucho varios compañeros en la escuela y se siente muy triste. ¿Qué debería hacer?",
        opciones: [],
        correcta: 0,
        institucionCartas: [
          C(
            "Contárselo a un maestro o autoridad",
            "Una persona de la escuela que puede ayudar (DECE).",
            "School"
          ),
          C(
            "No decir nada para que no se enojen",
            "Guardarse todo y seguir sufriendo.",
            "XCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Contarlo a un maestro o a la autoridad de la escuela (el DECE) es lo correcto: ellos pueden frenar el acoso y cuidarte. Callar no protege; contar sí.",
        retroAcierto:
          "¡Exacto! Contarle a un maestro o a la escuela te protege. No tienes que aguantar sola.",
        retroFallo:
          "Piénsalo otra vez: contar lo que pasa a un maestro o autoridad te protege. Callar no ayuda.",
        legal: {
          mecanismo: "Protección frente al acoso escolar",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Art. 206",
        },
        cierreNarrativo:
          "Tuviste la valentía de contarlo. Eso te protege a ti y a otros. Tu insignia brilla. ✦",
      },
      {
        id: "mecanismos-ninez-3",
        aspecto: "Pedir ayuda para la salud",
        pistaThot:
          "Si un niño está enfermo y no puede ver al médico, hay que avisar a un adulto para pedir ayuda. Tu salud importa y siempre hay a quién pedir.",
        enunciado:
          "Mateo está enfermo desde hace días, pero en su casa no lo llevan al médico. ¿Qué es lo mejor que puede pasar?",
        opciones: [],
        correcta: 0,
        institucionCartas: [
          C(
            "Avisar a un adulto y buscar el centro de salud",
            "Pedir ayuda para que lo atiendan; si no, la Junta Cantonal.",
            "Stethoscope"
          ),
          C(
            "Esperar sin decir nada",
            "Quedarse enfermo y no pedir ayuda.",
            "XCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Avisar a un adulto para ir al centro de salud es lo correcto. Si nadie ayuda, la Junta Cantonal protege a los niños. Tu salud es un derecho.",
        retroAcierto:
          "¡Muy bien! Tu salud importa. Avisar a un adulto y buscar el centro de salud es lo correcto.",
        retroFallo:
          "Recuerda: tu salud es un derecho. Hay que avisar a un adulto para pedir ayuda médica.",
        legal: {
          mecanismo: "Protección del derecho a la salud de la niñez",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Art. 206",
        },
        cierreNarrativo:
          "Pediste ayuda para cuidar la salud. Tu insignia de la justicia late con fuerza. ✦",
      },
      {
        id: "mecanismos-ninez-4",
        aspecto: "Tu cuerpo es tuyo",
        pistaThot:
          "Si alguien quiere tocarte de una forma que te incomoda, puedes decir NO, alejarte y contárselo a una persona de confianza. Tu cuerpo es tuyo.",
        enunciado:
          "Alguien quiere tocar a Daniel de una forma que lo hace sentir muy incómodo. ¿Qué puede hacer Daniel?",
        opciones: [],
        correcta: 0,
        institucionCartas: [
          C(
            "Decir NO, alejarse y contarlo",
            "A una persona de confianza; ellos avisan a la policía de niños (DINAPEN).",
            "ShieldCheck"
          ),
          C(
            "Quedarse quieto y no contar nada",
            "Guardar el secreto aunque lo incomode.",
            "XCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Decir NO, alejarse y contarlo a una persona de confianza es lo correcto. Ellos pueden acudir a la DINAPEN o a la Fiscalía. Tu cuerpo es tuyo y contarlo está bien.",
        retroAcierto:
          "¡Muy bien! Tu cuerpo es tuyo. Decir NO, alejarte y contarlo te protege.",
        retroFallo:
          "Recuerda: tu cuerpo es tuyo. Puedes decir NO, alejarte y contarlo a una persona de confianza.",
        legal: {
          mecanismo: "Protección especializada de la niñez (DINAPEN)",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Art. 269",
        },
        cierreNarrativo:
          "Aprendiste que tu cuerpo es tuyo y que contarlo está bien. Tu insignia brilla. ✦",
      },
      {
        id: "mecanismos-ninez-5",
        aspecto: "El derecho a la escuela",
        pistaThot:
          "Ir a la escuela es tu derecho. Si no te dejan ir, hay que contarlo para pedir ayuda: la Junta Cantonal protege a los niños.",
        enunciado:
          "A Valentina no la dejan ir a la escuela, aunque ella quiere estudiar. ¿Qué debería pasar?",
        opciones: [],
        correcta: 0,
        institucionCartas: [
          C(
            "Contarlo para pedir ayuda",
            "A una persona de confianza o a la Junta Cantonal de Protección.",
            "Building2"
          ),
          C(
            "Aceptar que ya no estudiará",
            "Resignarse a no ir nunca a la escuela.",
            "XCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Contarlo para pedir ayuda es lo correcto. La Junta Cantonal de Protección defiende el derecho de los niños a ir a la escuela. Estudiar es tu derecho.",
        retroAcierto:
          "¡Exacto! Ir a la escuela es tu derecho. Contarlo para pedir ayuda es lo correcto.",
        retroFallo:
          "Recuerda: estudiar es tu derecho. Si no te dejan ir, hay que contarlo y pedir ayuda.",
        legal: {
          mecanismo: "Protección del derecho a la educación",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Art. 206",
        },
        cierreNarrativo:
          "Defendiste tu derecho a estudiar. Tu insignia de la justicia brilla al máximo. ✦",
      },
    ].map((c): Caso => ({ ...c, soloInstitucion: true })),
  },

  // ===========================================================================
  // NIVEL 2 · ADOLESCENCIA (12-17) — "El mecanismo y la institución cercana".
  // PREMIUM · AMBOS toques · mecanismo en lenguaje natural (3 opciones) ·
  // institución 2-3 cartas · SIN ley en pantalla.
  // ===========================================================================
  {
    id: 2,
    slug: "adolescencia",
    nombre: "Adolescencia",
    edad: "12 a 17 años",
    tema: "El mecanismo y la institución cercana",
    cierreThemis:
      "Bien hecho. Ahora distingues qué acción tomar y a qué puerta tocar: denunciar un delito, pedir que borren tus datos, defender una decisión justa o exigir información. Conocer la ruta es la mitad del camino para defender tus derechos.",
    acento: "var(--color-themis)", // Themis reta
    muestraLey: false,
    premium: true,
    casos: [
      {
        id: "mecanismos-adolescencia-1",
        aspecto: "Difusión de imágenes sin permiso",
        pistaThot:
          "Difundir una foto íntima de alguien sin su permiso es un delito. Lo correcto es denunciar y buscar ayuda especializada.",
        enunciado:
          "Suben una foto privada de Andrea sin su permiso y la comparten en redes. ¿Qué acción corresponde?",
        opciones: [
          "Denunciar: difundir esa imagen sin permiso es un delito.",
          "Borrar la foto una sola vez y olvidar el tema.",
          "Responder con otra foto para vengarse.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Fiscalía / DINAPEN",
            "Investigan el delito; la DINAPEN apoya cuando la víctima es menor.",
            "Gavel"
          ),
          C(
            "La Defensoría del Pueblo",
            "Acompaña reclamos, pero no investiga delitos.",
            "Scale"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Como es un delito, la ruta es la Fiscalía (que investiga), con apoyo de la DINAPEN por tratarse de una persona menor de edad. La Defensoría acompaña, pero no persigue delitos.",
        retroAcierto:
          "Correcto. Difundir imágenes sin permiso es delito: denunciar en la Fiscalía (con la DINAPEN) te protege.",
        retroFallo:
          "Ojo: difundir esa imagen sin permiso es un delito. Lo que protege es denunciarlo ante la Fiscalía.",
        legal: {
          mecanismo: "Denuncia penal (difusión de imágenes sin consentimiento)",
          ley: "COIP",
          articulo: "COIP [VERIFICAR EN R.O.]",
        },
      },
      {
        id: "mecanismos-adolescencia-2",
        aspecto: "Borrar mis datos",
        pistaThot:
          "Tus datos personales son tuyos. Puedes pedir que los corrijan o los borren: eso es el hábeas data, en lenguaje sencillo.",
        enunciado:
          "Una app guarda datos personales de un adolescente y, aunque pide que los borren, no lo hacen. ¿Qué acción corresponde?",
        opciones: [
          "Pedir que corrijan o eliminen sus datos personales.",
          "Crear otra cuenta y dejar la primera como está.",
          "No hacer nada: los datos ya no son suyos.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "La Defensoría del Pueblo",
            "Apoya y patrocina para que se respeten tus datos.",
            "Scale"
          ),
          C(
            "La Fiscalía",
            "Investiga delitos; aquí no se trata de eso.",
            "Gavel"
          ),
          C(
            "La empresa, sin más",
            "Dejar todo en manos de quien retiene los datos.",
            "XCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Tus datos son tuyos: puedes exigir que los corrijan o borren. La Defensoría del Pueblo apoya y patrocina este tipo de reclamo. No es un caso para la Fiscalía.",
        retroAcierto:
          "Correcto. Tus datos son tuyos: pedir que los borren, con apoyo de la Defensoría, es la ruta.",
        retroFallo:
          "Recuerda: tus datos son tuyos. Puedes pedir que los corrijan o borren, con apoyo de la Defensoría.",
        legal: {
          mecanismo: "Hábeas data (en lenguaje natural)",
          ley: "Constitución",
          articulo: "Const. Art. 92",
        },
      },
      {
        id: "mecanismos-adolescencia-3",
        aspecto: "Una decisión justa",
        pistaThot:
          "Toda decisión que te afecta debe ser justa y seguir un proceso. Si te expulsan sin un proceso justo, puedes reclamar y defender tu derecho.",
        enunciado:
          "Expulsan a un adolescente del colegio sin ningún proceso justo: no lo escucharon ni le explicaron. ¿Qué acción corresponde?",
        opciones: [
          "Reclamar y actuar para defender el derecho a un proceso justo.",
          "Aceptar la expulsión sin preguntar nada.",
          "Cambiarse de colegio y no reclamar.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "La Defensoría del Pueblo",
            "Patrocina la defensa de tu derecho ante decisiones injustas.",
            "Scale"
          ),
          C(
            "La Fiscalía",
            "Investiga delitos; esto no es un delito.",
            "Gavel"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Toda decisión que te afecta debe ser justa. La Defensoría del Pueblo patrocina la defensa de tu derecho frente a una expulsión sin proceso. No es un caso penal para la Fiscalía.",
        retroAcierto:
          "Correcto. Una decisión que te afecta debe ser justa: la Defensoría te ayuda a defenderla.",
        retroFallo:
          "Recuerda: toda decisión que te afecta debe ser justa. Puedes reclamar, con apoyo de la Defensoría.",
        legal: {
          mecanismo: "Acción de protección (decisión sin proceso justo)",
          ley: "Constitución",
          articulo: "Const. Art. 88",
        },
      },
      {
        id: "mecanismos-adolescencia-4",
        aspecto: "Violencia en casa",
        pistaThot:
          "Nadie debe vivir con miedo. Si hay violencia contra un adolescente en casa, hay que buscar protección urgente.",
        enunciado:
          "Hay violencia contra un adolescente dentro de su propia casa. ¿Qué acción corresponde para protegerlo?",
        opciones: [
          "Buscar protección urgente para frenar la violencia.",
          "Esperar a ver si la situación mejora sola.",
          "Guardar el secreto para no causar problemas.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Junta Cantonal / ECU911",
            "Protección urgente; y la Fiscalía si hay un delito.",
            "ShieldCheck"
          ),
          C(
            "Esperar y no avisar",
            "Dejar pasar la violencia sin pedir ayuda.",
            "XCircle"
          ),
          C(
            "Solo contárselo a un amigo",
            "Sin acudir a quien sí puede proteger.",
            "MessageCircle"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Frente a la violencia, la protección urgente la dan la Junta Cantonal y el ECU911; si hay delito, también la Fiscalía. Nadie debe vivir con miedo: hay instituciones que protegen.",
        retroAcierto:
          "Correcto. Frente a la violencia, la Junta Cantonal y el ECU911 protegen de inmediato.",
        retroFallo:
          "Recuerda: nadie debe vivir con miedo. La Junta Cantonal y el ECU911 dan protección urgente.",
        legal: {
          mecanismo: "Protección urgente de la niñez y adolescencia",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Art. 206",
        },
      },
      {
        id: "mecanismos-adolescencia-5",
        aspecto: "Exigir información",
        pistaThot:
          "La información pública se puede exigir. Si un colegio público te niega tus notas o actas, puedes pedirlas y exigirlas.",
        enunciado:
          "Un colegio público le niega a una estudiante el acceso a sus notas y actas, que son información pública. ¿Qué acción corresponde?",
        opciones: [
          "Pedir y exigir la información pública que le niegan.",
          "Quedarse sin sus notas y no insistir.",
          "Inventar las notas para el trámite que necesita.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "La Defensoría del Pueblo",
            "Apoya y patrocina la exigencia de información pública.",
            "Scale"
          ),
          C(
            "La Fiscalía",
            "Investiga delitos; esto no es un delito.",
            "Gavel"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "La información pública es exigible. La Defensoría del Pueblo apoya y patrocina este reclamo. No es un caso penal para la Fiscalía.",
        retroAcierto:
          "Correcto. La información pública se puede exigir, con apoyo de la Defensoría del Pueblo.",
        retroFallo:
          "Recuerda: la información pública se puede exigir. La Defensoría te apoya para reclamarla.",
        legal: {
          mecanismo: "Acceso a la información pública",
          ley: "Constitución",
          articulo: "Const. Art. 91",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 3 · ADULTOS JÓVENES (18-35) — "Mecanismo + institución + base legal".
  // PREMIUM · AMBOS toques · mecanismo 4 opciones · institución 4 cartas vecinas
  // (Defensoría, Fiscalía, Junta Cantonal, Corte Constitucional) · ley VISIBLE.
  // OJO: "Tribunal Constitucional" (extinto 2008) NUNCA es correcto: distractor.
  // ===========================================================================
  {
    id: 3,
    slug: "adultos-jovenes",
    nombre: "Adultos jóvenes",
    edad: "18 a 35 años",
    tema: "Mecanismo, institución y base legal",
    cierreThemis:
      "Sentencia firme: dominas la ruta. Sabes que las garantías del Art. 86 (protección, hábeas corpus, hábeas data, acceso a la información) se presentan ante CUALQUIER JUEZ del lugar, y que solo la acción por incumplimiento y la extraordinaria de protección van a la Corte Constitucional. Distingues el mecanismo, la institución y su base legal.",
    acento: "var(--color-primary)", // verde institucional
    muestraLey: true,
    premium: true,
    casos: [
      {
        id: "mecanismos-adultos-1",
        aspecto: "Acción de protección",
        pistaThot:
          "La acción de protección ampara derechos vulnerados por una autoridad pública NO judicial (o por particulares en supuestos tasados). Se presenta ante el juez del lugar; la Defensoría puede patrocinar.",
        enunciado:
          "Un GAD niega un servicio a una persona por discriminación, mediante un acto administrativo. ¿Qué mecanismo corresponde?",
        opciones: [
          "Acción de protección.",
          "Hábeas corpus.",
          "Acción por incumplimiento.",
          "Acceso a la información pública.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Juez del lugar",
            "La garantía se presenta ante cualquier juez; la Defensoría patrocina.",
            "Gavel"
          ),
          C(
            "Corte Constitucional",
            "Solo incumplimiento y extraordinaria de protección.",
            "Landmark"
          ),
          C(
            "Fiscalía",
            "Investiga delitos; aquí no hay delito.",
            "Search"
          ),
          C(
            "Junta Cantonal de Protección",
            "Medidas administrativas para NNA; no es el caso.",
            "Building2"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "La acción de protección es una garantía del Art. 86: se presenta ante el JUEZ del lugar (la Defensoría puede patrocinar), no ante la Corte Constitucional. La Corte solo conoce incumplimiento y extraordinaria de protección.",
        retroAcierto:
          "Correcto. Acción de protección ante el juez del lugar: ampara derechos frente a autoridad pública no judicial.",
        retroFallo:
          "Es acción de protección, ante el JUEZ del lugar. No va a la Corte Constitucional ni es un caso penal.",
        legal: {
          mecanismo: "Acción de protección",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 88; LOGJCC 39-42 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-adultos-2",
        aspecto: "Hábeas corpus",
        pistaThot:
          "El hábeas corpus recupera la libertad cuando una persona está detenida de forma ilegal o arbitraria, o desaparecida. Se presenta ante el juez, con audiencia en 24 horas.",
        enunciado:
          "Un familiar fue detenido sin orden y no aparece: nadie sabe dónde está. ¿Qué mecanismo corresponde?",
        opciones: [
          "Hábeas corpus.",
          "Hábeas data.",
          "Acción de protección.",
          "Acción extraordinaria de protección.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Juez (audiencia en 24 horas)",
            "El hábeas corpus se presenta ante el juez del lugar.",
            "Gavel"
          ),
          C(
            "Corte Constitucional",
            "No es la vía: solo incumplimiento y extraordinaria.",
            "Landmark"
          ),
          C(
            "Defensoría del Pueblo",
            "Puede acompañar, pero no resuelve la libertad.",
            "Scale"
          ),
          C(
            "Junta Cantonal de Protección",
            "Medidas administrativas para NNA; no es el caso.",
            "Building2"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "El hábeas corpus se presenta ante el JUEZ del lugar, con audiencia en 24 horas. Es una garantía del Art. 86, no va a la Corte Constitucional. La Defensoría puede acompañar, pero la libertad la resuelve el juez.",
        retroAcierto:
          "Correcto. Hábeas corpus ante el juez, con audiencia en 24 horas: recupera la libertad ilegal o arbitraria.",
        retroFallo:
          "Es hábeas corpus, ante el JUEZ con audiencia en 24 horas. No es hábeas data ni va a la Corte Constitucional.",
        legal: {
          mecanismo: "Hábeas corpus",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Arts. 89-90; LOGJCC 43-46 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-adultos-3",
        aspecto: "Hábeas data (distractor: acceso a la información)",
        pistaThot:
          "El hábeas data protege TUS datos personales: acceder a ellos, rectificarlos y eliminarlos. No confundirlo con el acceso a la información pública (que es información del Estado, no tus datos).",
        enunciado:
          "Un banco mantiene datos personales erróneos sobre ti y, pese a tus pedidos, no los corrige. ¿Qué mecanismo corresponde?",
        opciones: [
          "Hábeas data.",
          "Acceso a la información pública.",
          "Acción de protección.",
          "Acción por incumplimiento.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Juez del lugar",
            "El hábeas data se presenta ante el juez; la Defensoría patrocina.",
            "Gavel"
          ),
          C(
            "Corte Constitucional",
            "No es la vía: solo incumplimiento y extraordinaria.",
            "Landmark"
          ),
          C(
            "Fiscalía",
            "Investiga delitos; aquí no hay delito.",
            "Search"
          ),
          C(
            "Junta Cantonal de Protección",
            "Medidas administrativas para NNA; no es el caso.",
            "Building2"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Como se trata de TUS datos personales (rectificar/eliminar), el mecanismo es el hábeas data, ante el JUEZ del lugar (la Defensoría patrocina). Cuidado con el distractor: el acceso a la información pública es para información del Estado, no para tus datos.",
        retroAcierto:
          "Correcto. Hábeas data ante el juez: permite acceder, rectificar y eliminar TUS datos personales.",
        retroFallo:
          "Es hábeas data (tus datos personales), no acceso a la información pública (información del Estado). Va ante el juez.",
        legal: {
          mecanismo: "Hábeas data",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 92; LOGJCC 49-51 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-adultos-4",
        aspecto: "Acceso a la información (distractor: hábeas data)",
        pistaThot:
          "El acceso a la información pública sirve cuando el Estado niega información que es pública. Distinto del hábeas data (que es sobre TUS datos personales).",
        enunciado:
          "Un ministerio no entrega cierta información pública que una persona solicitó formalmente. ¿Qué mecanismo corresponde?",
        opciones: [
          "Acción de acceso a la información pública.",
          "Hábeas data.",
          "Acción de protección.",
          "Hábeas corpus.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Juez del lugar",
            "Se presenta ante el juez; la Defensoría patrocina.",
            "Gavel"
          ),
          C(
            "Corte Constitucional",
            "No es la vía: solo incumplimiento y extraordinaria.",
            "Landmark"
          ),
          C(
            "Fiscalía",
            "Investiga delitos; aquí no hay delito.",
            "Search"
          ),
          C(
            "Junta Cantonal de Protección",
            "Medidas administrativas para NNA; no es el caso.",
            "Building2"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "Como el Estado niega información PÚBLICA, el mecanismo es el acceso a la información, ante el JUEZ del lugar (la Defensoría patrocina). Cuidado con el distractor: el hábeas data es para TUS datos personales, no para información del Estado.",
        retroAcierto:
          "Correcto. Acceso a la información pública ante el juez: la información pública es exigible judicialmente.",
        retroFallo:
          "Es acceso a la información pública (información del Estado), no hábeas data (tus datos). Va ante el juez.",
        legal: {
          mecanismo: "Acceso a la información pública",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 91; LOGJCC 47-48 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-adultos-5",
        aspecto: "Acción por incumplimiento (Corte Constitucional)",
        pistaThot:
          "La acción por incumplimiento exige que se cumpla una norma con obligación clara que la autoridad no acata. A diferencia de las garantías del Art. 86, esta SÍ va a la Corte Constitucional.",
        enunciado:
          "Una ley vigente impone una obligación clara, pero la autoridad simplemente no la cumple. ¿Qué mecanismo y ante quién?",
        opciones: [
          "Acción por incumplimiento.",
          "Acción de protección ante el juez ordinario.",
          "Hábeas data.",
          "Acceso a la información pública.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Corte Constitucional",
            "La acción por incumplimiento se presenta ante la Corte Constitucional.",
            "Landmark"
          ),
          C(
            "Juez del lugar",
            "Conoce las garantías del Art. 86, no el incumplimiento.",
            "Gavel"
          ),
          C(
            "Tribunal Constitucional",
            "Órgano extinto en 2008: ya no existe.",
            "XCircle"
          ),
          C(
            "Defensoría del Pueblo",
            "Puede patrocinar, pero no resuelve esta acción.",
            "Scale"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "La acción por incumplimiento se presenta ante la CORTE CONSTITUCIONAL (no ante el juez ordinario): exige cumplir una norma con obligación clara. Cuidado con el distractor: el 'Tribunal Constitucional' se extinguió en 2008 y ya no existe.",
        retroAcierto:
          "Correcto. Acción por incumplimiento ante la Corte Constitucional: exige cumplir normas con obligación clara.",
        retroFallo:
          "Es acción por incumplimiento, y va a la CORTE CONSTITUCIONAL (no al juez ordinario, ni al extinto 'Tribunal Constitucional').",
        legal: {
          mecanismo: "Acción por incumplimiento",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 93; LOGJCC 52-57 [VERIFICAR R.O.]",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 4 · LIDERAZGO — "Casos límite, elección fina". Todos dilema:true.
  // PREMIUM · AMBOS toques · institución hasta 4 cartas · norma fina.
  // ===========================================================================
  {
    id: 4,
    slug: "liderazgo",
    nombre: "Liderazgo",
    edad: "Formación de liderazgo",
    tema: "Casos límite: elegir la ruta exacta",
    cierreThemis:
      "Maestría alcanzada. En los casos límite hallaste la ruta exacta: la extraordinaria de protección solo contra sentencias firmes agotados los recursos; las medidas cautelares pueden ser autónomas y previas; el incumplimiento alcanza a informes internacionales; la acción de protección sí procede contra particulares en supuestos tasados; y la vía administrativa y la penal son complementarias, no excluyentes. Listo para liderar la defensa de los derechos.",
    acento: "var(--color-gold)", // dorado justicia: nivel experto
    muestraLey: true,
    premium: true,
    casos: [
      {
        id: "mecanismos-liderazgo-1",
        aspecto: "Acción extraordinaria de protección",
        dilema: true,
        pistaThot:
          "La acción extraordinaria de protección procede SOLO contra sentencias o autos definitivos, una vez agotados los recursos. Se presenta ante la Corte Constitucional.",
        enunciado:
          "Una sentencia firme vulneró el debido proceso y ya se agotaron todos los recursos ordinarios. ¿Qué mecanismo corresponde?",
        opciones: [
          "Acción extraordinaria de protección.",
          "Acción de protección ordinaria.",
          "Hábeas data.",
          "Acción por incumplimiento.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Corte Constitucional",
            "La extraordinaria de protección se presenta ante la Corte Constitucional.",
            "Landmark"
          ),
          C(
            "Juez del lugar",
            "Conoce las garantías ordinarias, no esta acción.",
            "Gavel"
          ),
          C(
            "Tribunal Constitucional",
            "Órgano extinto en 2008: ya no existe.",
            "XCircle"
          ),
          C(
            "Defensoría del Pueblo",
            "Puede patrocinar, pero no resuelve esta acción.",
            "Scale"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "El núcleo: solo cabe la extraordinaria de protección contra SENTENCIAS o autos definitivos, agotados los recursos, y va a la CORTE CONSTITUCIONAL. No es la acción de protección ordinaria (que es contra actos no judiciales). Y el 'Tribunal Constitucional' ya no existe.",
        retroAcierto:
          "Correcto. Acción extraordinaria de protección ante la Corte Constitucional: solo contra sentencias firmes, agotados los recursos.",
        retroFallo:
          "Es la extraordinaria de protección (contra sentencias firmes), ante la CORTE CONSTITUCIONAL. No la ordinaria ni el extinto 'Tribunal Constitucional'.",
        legal: {
          mecanismo: "Acción extraordinaria de protección",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 94; LOGJCC 58-66 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-liderazgo-2",
        aspecto: "Medidas cautelares autónomas",
        dilema: true,
        pistaThot:
          "Las medidas cautelares previenen o cesan una amenaza inminente y grave. Pueden ser autónomas y previas (antes del juicio), y nunca son privativas de libertad. Se piden ante el juez.",
        enunciado:
          "Hay una amenaza inminente y grave de desalojo con daño irreversible, y aún no hay juicio de fondo. ¿Qué mecanismo corresponde?",
        opciones: [
          "Medidas cautelares autónomas.",
          "Acción de protección, como única vía posible.",
          "Acción por incumplimiento.",
          "Hábeas corpus.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Juez del lugar",
            "Las medidas cautelares se solicitan ante el juez.",
            "Gavel"
          ),
          C(
            "Corte Constitucional",
            "No es la vía para una cautelar autónoma local.",
            "Landmark"
          ),
          C(
            "Defensoría del Pueblo",
            "Puede patrocinar, pero no dicta la medida.",
            "Scale"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "El núcleo: ante una amenaza inminente y grave, antes del juicio, caben las medidas cautelares AUTÓNOMAS, que se piden ante el juez y pueden ser previas. No es cierto que la acción de protección sea la única vía. Las cautelares nunca son privativas de libertad.",
        retroAcierto:
          "Correcto. Medidas cautelares autónomas ante el juez: evitan o cesan la amenaza; pueden ser autónomas y previas.",
        retroFallo:
          "El núcleo: caben medidas cautelares autónomas (ante el juez), antes del juicio. La acción de protección no es la única vía.",
        legal: {
          mecanismo: "Medidas cautelares autónomas",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 87; LOGJCC 26-33 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-liderazgo-3",
        aspecto: "Incumplimiento de informe internacional",
        dilema: true,
        pistaThot:
          "La acción por incumplimiento incluye el cumplimiento de informes de organismos internacionales de derechos humanos con obligación clara. Va a la Corte Constitucional.",
        enunciado:
          "Un órgano internacional de DDHH emitió un informe con una obligación clara, y el Estado no la cumple. ¿Qué mecanismo corresponde?",
        opciones: [
          "Acción por incumplimiento.",
          "Acción extraordinaria de protección.",
          "Acción de protección ante el juez.",
          "Hábeas data.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Corte Constitucional",
            "La acción por incumplimiento se presenta ante la Corte Constitucional.",
            "Landmark"
          ),
          C(
            "Juez del lugar",
            "Conoce las garantías del Art. 86, no el incumplimiento.",
            "Gavel"
          ),
          C(
            "Tribunal Constitucional",
            "Órgano extinto en 2008: ya no existe.",
            "XCircle"
          ),
          C(
            "Defensoría del Pueblo",
            "Puede patrocinar, pero no resuelve esta acción.",
            "Scale"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "El núcleo: la acción por incumplimiento alcanza también a los informes de organismos internacionales de DDHH con obligación clara, y va a la CORTE CONSTITUCIONAL. No es la extraordinaria de protección (que es contra sentencias firmes).",
        retroAcierto:
          "Correcto. Acción por incumplimiento ante la Corte Constitucional: incluye informes de organismos internacionales de DDHH.",
        retroFallo:
          "Es acción por incumplimiento (incluye informes internacionales de DDHH), ante la CORTE CONSTITUCIONAL. No la extraordinaria.",
        legal: {
          mecanismo: "Acción por incumplimiento (informe internacional)",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 93; LOGJCC 52-57 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-liderazgo-4",
        aspecto: "Acción de protección contra particulares",
        dilema: true,
        pistaThot:
          "La acción de protección SÍ procede contra particulares en supuestos tasados: cuando prestan un servicio público impropio, hay subordinación o indefensión, o discriminación. Va ante el juez.",
        enunciado:
          "Un particular que presta un servicio público impropio vulnera a un usuario que queda en estado de indefensión. ¿Qué mecanismo corresponde?",
        opciones: [
          "Acción de protección (procede contra particulares en supuestos tasados).",
          "Ninguna: no procede contra particulares.",
          "Acción por incumplimiento.",
          "Hábeas corpus.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Juez del lugar",
            "La acción de protección se presenta ante el juez.",
            "Gavel"
          ),
          C(
            "Corte Constitucional",
            "Solo incumplimiento y extraordinaria; no es el caso.",
            "Landmark"
          ),
          C(
            "Fiscalía",
            "Investiga delitos; aquí no hay delito.",
            "Search"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "El núcleo: la acción de protección SÍ procede contra particulares en supuestos tasados (servicio público impropio, subordinación o indefensión, discriminación), y va ante el JUEZ. Es falso que 'no procede contra particulares'.",
        retroAcierto:
          "Correcto. Acción de protección ante el juez: sí procede contra particulares en supuestos tasados (servicio impropio, indefensión, discriminación).",
        retroFallo:
          "El núcleo: la acción de protección SÍ procede contra particulares en supuestos tasados, ante el juez. No es cierto que 'no procede'.",
        legal: {
          mecanismo: "Acción de protección contra particulares",
          ley: "Constitución / LOGJCC",
          articulo: "Const. Art. 88; LOGJCC 39-42 [VERIFICAR R.O.]",
        },
      },
      {
        id: "mecanismos-liderazgo-5",
        aspecto: "Vías paralelas: administrativa y penal",
        dilema: true,
        pistaThot:
          "Cuando un adolescente sufre violación de derechos por su entorno familiar, la protección administrativa (Junta Cantonal) y la persecución penal (Fiscalía/DINAPEN) son COMPLEMENTARIAS, no excluyentes: una no sustituye a la otra.",
        enunciado:
          "Un adolescente sufre violación de derechos por su entorno familiar. ¿Cuál es la ruta correcta entre la vía administrativa y la penal?",
        opciones: [
          "Ambas vías en paralelo: medida administrativa Y, si hay delito, vía penal.",
          "Solo la vía administrativa, como sustituta de la penal.",
          "Solo la vía penal, como sustituta de la administrativa.",
          "Ninguna: esperar a que la familia lo resuelva.",
        ],
        correcta: 0,
        institucionCartas: [
          C(
            "Junta Cantonal Y Fiscalía/DINAPEN",
            "Protección administrativa y persecución penal, en paralelo.",
            "ShieldCheck"
          ),
          C(
            "Solo la Junta Cantonal",
            "Como si reemplazara a la vía penal.",
            "Building2"
          ),
          C(
            "Solo la Fiscalía",
            "Como si reemplazara a la protección administrativa.",
            "Gavel"
          ),
        ],
        institucionCorrecta: 0,
        institucionExplica:
          "El núcleo: la protección administrativa (Junta Cantonal) y la persecución penal (Fiscalía/DINAPEN) son COMPLEMENTARIAS, no excluyentes. Una medida de protección del NNA no sustituye la investigación del delito, ni viceversa: van en paralelo.",
        retroAcierto:
          "Correcto. La Junta Cantonal (protección) y la Fiscalía/DINAPEN (delito) van en paralelo: son complementarias, no excluyentes.",
        retroFallo:
          "El núcleo: las dos vías son complementarias. La Junta Cantonal protege y la Fiscalía/DINAPEN persigue el delito; una no sustituye a la otra.",
        legal: {
          mecanismo: "Vías paralelas (protección administrativa y penal de NNA)",
          ley: "Código de la Niñez y Adolescencia",
          articulo: "CNA Arts. 206 y 269 [VERIFICAR R.O.]",
        },
      },
    ],
  },
];
