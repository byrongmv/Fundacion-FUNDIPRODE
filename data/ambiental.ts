// =============================================================================
// Contenido del juego "Defensores del Agua" — Categoría Derecho ambiental
// FUNDIPRODE · Derechos en Línea
// -----------------------------------------------------------------------------
// Estructura 5 × 4 × 5: 4 niveles × 5 casos = 20 preguntas.
//
// MECÁNICA "¿De quién es este derecho?" (Opción B). Mismo motor Tribunal/HUD de
// los juegos hermanos (Acto 1 Thot enseña · Acto 2 reta · Acto 3 Pax premia),
// EXTENDIDO con una DOBLE DECISIÓN en el Acto 2:
//   1) ¿Qué derecho?  (elegir entre los derechos ambientales)
//   2) ¿Quién es el titular?  (micro-elección de 2 cartas:
//        "Persona / comunidad"  vs.  "La naturaleza misma — el río / Pacha Mama")
// El acierto exige acertar AMBAS. Pax (Acto 3) explica por qué ESE titular y no
// el otro. El eje pedagógico central: distinguir PERSONA-TITULAR (derecho al
// agua, ambiente sano) de NATURALEZA-TITULAR (derechos de la naturaleza como
// sujeto, Const. Art. 71).
//
// Graduación por nivel:
//   - N1 Niñez (6-11): SOLO el primer toque (¿qué derecho?). El segundo toque se
//     APAGA (`soloPrimerToque: true`). 2-3 opciones, "bien vs mal" evidente, sin
//     nombrar leyes, con `cierreNarrativo` dorado de Pax. El titular se insinúa
//     solo con la imagen de la carta (no se exige elegir).
//   - N2 Adolescencia (12-17): ambos toques; titular con 2 cartas muy distintas;
//     se nombra el derecho; cita opcional al cierre. SIN bloque legal en pantalla.
//   - N3 Adultos jóvenes (18-35): ambos toques; 4 opciones de derecho; distractores
//     = derechos ambientales vecinos; derecho + ley + artículo visibles.
//   - N4 Liderazgo: dilemas (`dilema: true`, balanza en tensión), titular ambiguo
//     a propósito, norma fina.
//
// Regla crítica de graduación de lenguaje (igual que los juegos hermanos):
//   - Niñez (1) y Adolescencia (2): el campo `legal` es DATO INTERNO. La UI NO lo
//     renderiza (nivel.muestraLey = false).
//   - Adultos jóvenes (3) y Liderazgo (4): SÍ se muestra derecho + ley + artículo.
//
// BLOQUEO PREMIUM: Nivel 1 (Niñez) LIBRE; niveles 2, 3 y 4 PREMIUM (`premium`).
//
// CONTENIDO JURÍDICO validado por jurista-ddhh contra la biblioteca local
// (Constitución del Ecuador, LORHUyA, COA). NO se modifica aquí.
//
// PENDIENTES JURÍDICOS A RECONFIRMAR (ver caso liderazgo-1):
//   * Art. 407 literal (prohibición no absoluta de extracción en áreas protegidas)
//     queda PENDIENTE de reconfirmar en el Registro Oficial.
//   * Nueva Ley de Aguas / vigencia transitoria de la LORHUyA (Sentencia
//     45-15-IN/22, inconstitucional por la forma, efecto diferido): reconfirmar
//     estado normativo vigente.
// =============================================================================

export type NivelId = 1 | 2 | 3 | 4;

/** Clave del titular del derecho (eje pedagógico del juego). */
export type TitularClave = "persona" | "naturaleza";

/**
 * Carta del segundo toque ("¿quién es el titular?"). Son siempre 2 cartas muy
 * distintas. `clave` decide cuál es la correcta; `icono` es el nombre de un
 * ícono lucide-react que el componente resuelve a su componente React.
 */
export interface TitularCarta {
  clave: TitularClave;
  /** Etiqueta visible de la carta (p. ej. "Una persona / la comunidad"). */
  titulo: string;
  /** Subtítulo breve que ayuda a distinguir las dos cartas. */
  subtitulo: string;
  /** Nombre del ícono lucide-react (Users | Waves | ...). */
  icono: string;
}

export interface Caso {
  /** id legible: ambiental-nivel-N  (p. ej. ambiental-ninez-1) */
  id: string;
  /** Aspecto/sub-tema del caso (agua, ambiente sano, naturaleza, consulta…). */
  aspecto: string;
  /** Pista breve que ENSEÑA Thot (acto 1, plegable). */
  pistaThot: string;
  /** Enunciado del caso que se reta en el acto 2. */
  enunciado: string;

  // --- Primer toque: ¿qué derecho? ---
  opciones: string[];
  /** índice (0-based) de la opción de derecho correcta. */
  correcta: number;

  // --- Segundo toque: ¿quién es el titular? (N2-N4) ---
  /**
   * Clave del titular correcto. SIEMPRE presente (dato pedagógico interno);
   * en N1 NO se pregunta (soloPrimerToque), solo informa la imagen de la carta.
   */
  titularCorrecto: TitularClave;
  /** Las 2 cartas de titular que se muestran en el segundo toque. */
  titularCartas: TitularCarta[];
  /**
   * Explicación de Pax (Acto 3) de POR QUÉ ese titular y no el otro. Es el
   * corazón pedagógico de la mecánica. Se muestra siempre que haya segundo toque
   * (N2-N4); en N1 se omite del render.
   */
  titularExplica: string;
  /**
   * Si true, en este caso SOLO se juega el primer toque (¿qué derecho?). El
   * segundo toque (titular) se apaga. Lo usan todos los casos de Niñez (N1).
   */
  soloPrimerToque?: boolean;

  // --- Retroalimentación del primer toque (derecho) ---
  retroAcierto: string;
  retroFallo: string;

  /**
   * Fundamento legal. DATO INTERNO en niveles 1 y 2 (no se renderiza).
   * Visible solo en niveles 3 y 4 (nivel.muestraLey).
   */
  legal: {
    derecho: string;
    ley: string;
    articulo: string;
  };
  /** true = caso planteado como DILEMA (núcleo en tensión; balanza tensa). */
  dilema?: boolean;
  /**
   * Sello narrativo cálido de Pax. SOLO en los casos de Niñez (nivel 1). Si
   * existe, se muestra en el Acto 3 tras acertar, como línea dorada destacada.
   */
  cierreNarrativo?: string;
}

export interface Nivel {
  id: NivelId;
  slug: string;
  nombre: string;
  edad: string;
  /** Título temático del nivel (sello de Pax al cerrar). */
  tema: string;
  /** Mensaje cálido de cierre que da Pax al completar los 5 casos. */
  cierrePax: string;
  /** Color del nivel (acento), tomado de la paleta de marca. */
  acento: string;
  /** ¿Se muestra el bloque de fundamento legal en este nivel? (N3/N4). */
  muestraLey: boolean;
  /** true = nivel bloqueado tras paywall Premium (Nivel 1 libre; 2-4 Premium). */
  premium?: boolean;
  casos: Caso[];
}

export const CATEGORIA = "Derecho ambiental";

// -----------------------------------------------------------------------------
// Cartas de titular reutilizables (las dos opciones del segundo toque). Se
// componen por caso para variar subtítulos según la situación.
// -----------------------------------------------------------------------------
const CARTA_PERSONA = (subtitulo: string): TitularCarta => ({
  clave: "persona",
  titulo: "Una persona o la comunidad",
  subtitulo,
  icono: "Users",
});
const CARTA_NATURALEZA = (subtitulo: string): TitularCarta => ({
  clave: "naturaleza",
  titulo: "La naturaleza misma",
  subtitulo,
  icono: "Waves",
});

export const NIVELES: Nivel[] = [
  // ===========================================================================
  // NIVEL 1 · NIÑEZ (6-11) — "Los guardianes del agua y de la vida".
  // LIBRE · SOLO primer toque · sin ley en pantalla · con cierreNarrativo.
  // ===========================================================================
  {
    id: 1,
    slug: "ninez",
    nombre: "Niñez",
    edad: "6 a 11 años",
    tema: "Los guardianes del agua y de la vida",
    cierrePax:
      "¡Tu insignia de guardián del agua brilla con toda su luz! Aprendiste que el agua es tesoro de todos y que el río también está vivo. Cuidar el agua y la naturaleza es un poder de héroe.",
    acento: "var(--color-thot)", // Thot enseña: nivel introductorio
    muestraLey: false,
    premium: false,
    casos: [
      {
        id: "ambiental-ninez-1",
        aspecto: "Derecho al agua",
        pistaThot:
          "El agua es un tesoro de todos. Cerrar la llave cuando no la usas es un poder de guardián: cuidas el agua para ti y para los demás.",
        enunciado:
          "Tomás se lava las manos y deja la llave abierta mientras se enjabona; el agua corre y corre. ¿Qué hace un buen guardián del agua?",
        opciones: [
          "Cierra la llave mientras se enjabona; el agua es un tesoro que se cuida.",
          "Deja la llave abierta, total hay mucha agua.",
          "Abre también la otra llave para que salga más.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Todas las personas necesitamos agua para vivir."),
          CARTA_NATURALEZA("El río o la Pacha Mama como ser vivo."),
        ],
        titularExplica:
          "Aquí el derecho al agua es de las personas: todos la necesitamos para beber, lavarnos y vivir. Por eso la cuidamos.",
        retroAcierto:
          "¡Muy bien! El agua es un tesoro de todos. Cerrar la llave es un poder de guardián.",
        retroFallo:
          "Casi. El agua se cuida: cerrar la llave cuando no la usas es lo que hace un guardián.",
        legal: {
          derecho: "Derecho humano al agua",
          ley: "Constitución",
          articulo: "Const. Art. 12",
        },
        cierreNarrativo:
          "Cuidaste el agua como un verdadero guardián. Tu insignia del agua brilla más fuerte. ✦",
      },
      {
        id: "ambiental-ninez-2",
        aspecto: "Derechos de la naturaleza",
        pistaThot:
          "El río está vivo: tiene peces, plantas y agua que da vida. Cuando lo limpiamos, el río respira mejor. El río también tiene derechos.",
        enunciado:
          "Un grupo de niñas y niños recoge la basura de la orilla del río. Al terminar, el agua se ve más limpia y el río “respira” mejor. ¿Qué aprendieron?",
        opciones: [
          "Que el río está vivo y también tiene derechos: cuidarlo es defenderlo.",
          "Que el río es un basurero y da igual cómo esté.",
          "Que limpiar el río no sirve para nada.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("Las personas que pasean junto al río."),
          CARTA_NATURALEZA("El río mismo, que está vivo."),
        ],
        titularExplica:
          "Aquí el río es el titular: la naturaleza está viva y tiene derecho a existir y a estar sana, no solo porque nos sirve a nosotros.",
        retroAcierto:
          "¡Sí! El río está vivo y también tiene derechos. Limpiarlo es defenderlo.",
        retroFallo:
          "Recuerda: el río está vivo. Cuidarlo y limpiarlo lo ayuda a respirar mejor.",
        legal: {
          derecho: "Derechos de la naturaleza",
          ley: "Constitución",
          articulo: "Const. Art. 71",
        },
        cierreNarrativo:
          "Descubriste que el río está vivo y lo defendiste. Tu insignia del agua late con fuerza. ✦",
      },
      {
        id: "ambiental-ninez-3",
        aspecto: "Ambiente sano",
        pistaThot:
          "Todas las niñas y niños merecen aire limpio para crecer y jugar sanos. El aire sucio nos enferma.",
        enunciado:
          "Una fábrica echa mucho humo gris justo al lado del parque donde juegan los niños, y el aire huele feo. ¿Qué es lo justo?",
        opciones: [
          "Todos merecemos aire limpio para crecer y jugar sanos.",
          "El humo no importa, los niños pueden seguir jugando ahí.",
          "Los niños deben dejar de jugar para siempre y ya.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Las niñas y niños que respiran ese aire."),
          CARTA_NATURALEZA("El aire o el cielo como ser vivo."),
        ],
        titularExplica:
          "Aquí el derecho a un ambiente sano es de las personas: niñas y niños merecen aire limpio para crecer sanos.",
        retroAcierto:
          "¡Exacto! Todos merecemos aire limpio para crecer sanos. Eso es un ambiente sano.",
        retroFallo:
          "Piénsalo otra vez: el aire limpio es un derecho. Nadie debería respirar humo que enferma.",
        legal: {
          derecho: "Derecho a un ambiente sano",
          ley: "Constitución",
          articulo: "Const. Art. 14",
        },
        cierreNarrativo:
          "Defendiste el aire limpio para todos. Tu insignia del agua y la vida brilla. ✦",
      },
      {
        id: "ambiental-ninez-4",
        aspecto: "Derechos de la naturaleza",
        pistaThot:
          "El río no es un basurero. Un defensor del agua evita que se tire basura al río y cuida que siga limpio.",
        enunciado:
          "Camila ve que un amigo va a tirar una botella de plástico al río. ¿Qué hace una defensora del agua?",
        opciones: [
          "Le dice que no, que el río no es basurero, y guardan la botella para botarla bien.",
          "Le ayuda a tirar la botella más lejos al río.",
          "Tira ella también su botella, total una más.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("Las personas que viven cerca del río."),
          CARTA_NATURALEZA("El río mismo, que merece estar limpio."),
        ],
        titularExplica:
          "Aquí el titular es el río: la naturaleza tiene derecho a estar limpia y sana. Por eso no la usamos como basurero.",
        retroAcierto:
          "¡Bien hecho! El río no es basurero. Evitar que lo ensucien es ser defensor del agua.",
        retroFallo:
          "Recuerda: el río no es un basurero. Un defensor del agua evita que se tire basura al río.",
        legal: {
          derecho: "Derechos de la naturaleza / derecho al agua",
          ley: "Constitución",
          articulo: "Const. Arts. 71 y 12",
        },
        cierreNarrativo:
          "Protegiste el río de la basura. Eres un defensor del agua de verdad. ✦",
      },
      {
        id: "ambiental-ninez-5",
        aspecto: "Aviso / mecanismo de protección",
        pistaThot:
          "Si ves el agua con un color raro o mal olor, no la toques: avisa a una persona de confianza (mamá, papá o tu maestra) para que ayuden.",
        enunciado:
          "Mateo ve que el agua del riachuelo está de un color raro y huele mal. No sabe por qué. ¿Qué debería hacer un guardián?",
        opciones: [
          "Avisar a una persona de confianza (mamá, papá o su maestra) para que ayuden.",
          "Tomar el agua para probar a qué sabe.",
          "No decir nada y seguir jugando.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Las personas que cuidan y pueden ayudar."),
          CARTA_NATURALEZA("El riachuelo como ser vivo."),
        ],
        titularExplica:
          "Aquí lo importante es que una persona guardiana avisa a otra persona de confianza para que ayuden a proteger a todos y al agua.",
        retroAcierto:
          "¡Muy bien! Un guardián avisa a una persona de confianza para que ayude. No tomes agua que se ve rara.",
        retroFallo:
          "Cuidado: no tomes agua con color raro o mal olor. Lo mejor es avisar a una persona de confianza.",
        legal: {
          derecho: "Aviso y protección ambiental (acceso a justicia)",
          ley: "Constitución",
          articulo: "Const. Art. 397.1",
        },
        cierreNarrativo:
          "Avisaste con valentía para proteger el agua. Tu insignia brilla al máximo. ✦",
      },
    ].map((c): Caso => ({ ...c, titularCorrecto: c.titularCorrecto as TitularClave, soloPrimerToque: true })),
  },

  // ===========================================================================
  // NIVEL 2 · ADOLESCENCIA (12-17) — "Conocer mis derechos sobre el agua y la
  // naturaleza". PREMIUM · AMBOS toques · sin ley en pantalla · cita opcional.
  // ===========================================================================
  {
    id: 2,
    slug: "adolescencia",
    nombre: "Adolescencia",
    edad: "12 a 17 años",
    tema: "Conocer mis derechos sobre el agua y la naturaleza",
    cierrePax:
      "Lo lograste: ahora distingues tu derecho al agua y a un ambiente sano (de las personas) de los derechos de la naturaleza (del río mismo), y sabes que el Estado debe consultar a la comunidad. Sigue defendiéndolos con criterio.",
    acento: "var(--color-themis)", // Themis reta: distractores sutiles
    muestraLey: false,
    premium: true,
    casos: [
      {
        id: "ambiental-adolescencia-1",
        aspecto: "Derecho al agua (prelación)",
        pistaThot:
          "El agua para beber va primero: el consumo humano tiene prioridad sobre el uso productivo o industrial.",
        enunciado:
          "Una empresa quiere usar el agua de la quebrada para su producción, pero entonces las casas del barrio se quedarían sin agua para tomar. ¿Qué derecho va primero?",
        opciones: [
          "El derecho de las personas al agua para beber: el consumo humano va primero.",
          "El derecho de la empresa a usar el agua para producir y vender.",
          "Ninguno; el que llegue primero a la quebrada se queda con el agua.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Las familias del barrio que necesitan beber agua."),
          CARTA_NATURALEZA("La quebrada misma, como ser vivo."),
        ],
        titularExplica:
          "El titular aquí es la PERSONA: el derecho humano al agua para consumo va primero (prelación). Es distinto de los derechos de la quebrada como naturaleza.",
        retroAcierto:
          "Correcto. Tu derecho al agua para beber va primero: el consumo humano antes que el uso productivo.",
        retroFallo:
          "Ojo: el agua para beber tiene prioridad. El consumo humano va antes que el uso productivo.",
        legal: {
          derecho: "Derecho humano al agua (prelación)",
          ley: "Constitución / LORHUyA",
          articulo: "Const. Art. 318; LORHUyA Art. 86",
        },
      },
      {
        id: "ambiental-adolescencia-2",
        aspecto: "Derechos de la naturaleza",
        pistaThot:
          "En Ecuador la naturaleza es sujeto de derechos: tiene derecho a existir y a regenerarse, no solo porque nos sirve.",
        enunciado:
          "Alguien dice: “los ríos no sienten, no tienen derechos”. En Ecuador, ¿es cierto eso?",
        opciones: [
          "No: la naturaleza es sujeto de derechos; existe y se regenera, no solo porque nos sirve.",
          "Sí: como no sienten, los ríos no pueden tener ningún derecho.",
          "Los ríos solo importan si una persona los usa.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("Las personas que usan o disfrutan el río."),
          CARTA_NATURALEZA("El río o Pacha Mama, sujeto de derechos."),
        ],
        titularExplica:
          "El titular es la NATURALEZA misma: en Ecuador es sujeto de derechos y tiene derecho a existir y regenerarse, con independencia de su utilidad para las personas.",
        retroAcierto:
          "Correcto. La naturaleza es sujeto de derechos: existe y se regenera, no solo porque nos sirve.",
        retroFallo:
          "En Ecuador sí: la naturaleza es sujeto de derechos. Tiene derecho a existir y a regenerarse.",
        legal: {
          derecho: "Derechos de la naturaleza",
          ley: "Constitución",
          articulo: "Const. Art. 71",
        },
      },
      {
        id: "ambiental-adolescencia-3",
        aspecto: "Ambiente sano",
        pistaThot:
          "Vivir en un ambiente sano es tu derecho. Si una planta contamina el aire del barrio y la gente enferma, ese derecho se está vulnerando.",
        enunciado:
          "Una planta industrial contamina el aire del barrio y varios vecinos empiezan a enfermarse de las vías respiratorias. ¿Qué derecho está en juego?",
        opciones: [
          "El derecho de las personas a vivir en un ambiente sano.",
          "Ningún derecho; la planta puede contaminar lo que quiera.",
          "Solo el derecho de la planta a producir.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Los vecinos del barrio que enferman."),
          CARTA_NATURALEZA("El aire o el ecosistema como ser vivo."),
        ],
        titularExplica:
          "El titular es la PERSONA/colectividad: el derecho a un ambiente sano protege la salud y la vida de las personas. (Es distinto de los derechos de la naturaleza.)",
        retroAcierto:
          "Correcto. Vivir en un ambiente sano es tu derecho, y enfermar por la contaminación lo vulnera.",
        retroFallo:
          "Ojo: vivir en un ambiente sano es un derecho de las personas. Contaminar y enfermar al barrio lo vulnera.",
        legal: {
          derecho: "Derecho a un ambiente sano",
          ley: "Constitución / COA",
          articulo: "Const. Art. 14; COA Art. 5",
        },
      },
      {
        id: "ambiental-adolescencia-4",
        aspecto: "Consulta ambiental",
        pistaThot:
          "Toda decisión del Estado que pueda afectar el ambiente se consulta a la comunidad antes de decidir.",
        enunciado:
          "El municipio aprueba un proyecto que afectará al río, pero no avisó ni preguntó a la gente del lugar. ¿Qué se vulneró?",
        opciones: [
          "El derecho de la comunidad a ser consultada sobre decisiones que afecten el ambiente.",
          "Nada: el municipio decide solo y no tiene que avisar.",
          "Solo un trámite interno del municipio, sin derechos de por medio.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("La comunidad que debe ser consultada."),
          CARTA_NATURALEZA("El río afectado por el proyecto."),
        ],
        titularExplica:
          "El titular de la consulta es la COMUNIDAD (personas): toda decisión estatal que pueda afectar el ambiente debe consultarse a la comunidad antes de adoptarse.",
        retroAcierto:
          "Correcto. Toda decisión del Estado que pueda afectar el ambiente se consulta a la comunidad.",
        retroFallo:
          "Falta la consulta: las decisiones estatales que afectan el ambiente deben consultarse a la comunidad.",
        legal: {
          derecho: "Consulta ambiental",
          ley: "Constitución",
          articulo: "Const. Art. 398",
        },
      },
      {
        id: "ambiental-adolescencia-5",
        aspecto: "Principio precautorio",
        pistaThot:
          "Cuando hay sospecha fuerte de daño ambiental aunque no haya certeza científica total, se actúa con precaución a favor del ambiente.",
        enunciado:
          "No hay certeza científica de que una actividad dañe el río, pero hay una sospecha fuerte de que sí. ¿Cómo se debe actuar?",
        opciones: [
          "Con precaución a favor del ambiente: en la duda, se protege.",
          "Esperar a que haya un daño real y comprobado para recién actuar.",
          "Seguir adelante: si no hay certeza, no pasa nada.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("La comunidad que podría sufrir el daño."),
          CARTA_NATURALEZA("El río que podría resultar dañado."),
        ],
        titularExplica:
          "El principio precautorio protege a la vez a las personas/comunidad y al ambiente: en la duda razonable sobre un daño, se actúa a favor de la protección.",
        retroAcierto:
          "Correcto. En la duda sobre un posible daño ambiental, se actúa con precaución a favor del ambiente.",
        retroFallo:
          "Recuerda el principio precautorio: ante la duda razonable de daño, se protege el ambiente, no se espera al daño.",
        legal: {
          derecho: "Principio precautorio",
          ley: "Constitución / COA",
          articulo: "Const. Art. 396; COA Art. 9.7 y 9.5",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 3 · ADULTOS JÓVENES (18-35) — "Distinguir y exigir".
  // PREMIUM · AMBOS toques · 4 opciones · derecho + ley + artículo VISIBLES.
  // Distractores = derechos ambientales vecinos.
  // ===========================================================================
  {
    id: 3,
    slug: "adultos-jovenes",
    nombre: "Adultos jóvenes",
    edad: "18 a 35 años",
    tema: "Distinguir y exigir",
    cierrePax:
      "Equilibrio logrado. Sabes distinguir el derecho humano al agua y al ambiente sano (titular: la persona) de los derechos de la naturaleza (titular: la naturaleza), y conoces la consulta ambiental y el acceso a la justicia ambiental con carga de prueba invertida.",
    acento: "var(--color-primary)", // verde institucional
    muestraLey: true,
    premium: true,
    casos: [
      {
        id: "ambiental-adultos-1",
        aspecto: "Derecho humano al agua",
        pistaThot:
          "El derecho humano al agua tiene prelación: el consumo humano va antes que el uso productivo. No confundirlo con derechos de la naturaleza ni con ambiente sano.",
        enunciado:
          "Una empresa logra que se corte el agua potable de un barrio para abastecer a una embotelladora. ¿Qué derecho se vulnera de raíz?",
        opciones: [
          "El derecho humano al agua (con prelación del consumo humano).",
          "Los derechos de la naturaleza del acuífero.",
          "El derecho a un ambiente sano del barrio.",
          "El derecho de la comunidad a la consulta ambiental.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Los habitantes del barrio que se quedan sin agua."),
          CARTA_NATURALEZA("El acuífero o la fuente como naturaleza."),
        ],
        titularExplica:
          "El titular es la PERSONA: el núcleo es el derecho humano al agua, con prelación del consumo humano. No es un caso de derechos de la naturaleza (que tendría como titular a la fuente misma).",
        retroAcierto:
          "Correcto. El núcleo es el derecho humano al agua, con prelación del consumo humano sobre el uso productivo.",
        retroFallo:
          "El núcleo es el derecho humano al agua (prelación del consumo humano), no los derechos de la naturaleza ni el ambiente sano.",
        legal: {
          derecho: "Derecho humano al agua (prelación)",
          ley: "Constitución / LORHUyA",
          articulo: "Const. Arts. 12 y 318; LORHUyA Art. 86",
        },
      },
      {
        id: "ambiental-adultos-2",
        aspecto: "Derechos de la naturaleza (restauración)",
        pistaThot:
          "Cuando se demanda a NOMBRE del río, el titular es la naturaleza. La restauración del ecosistema es independiente de la indemnización a las personas.",
        enunciado:
          "Un derrame mata la vida de un río y una organización demanda “a nombre del río” su restauración. ¿Qué derecho se ejerce y quién es el titular?",
        opciones: [
          "Los derechos de la naturaleza: el río es titular y se exige su restauración.",
          "El derecho humano al agua de los vecinos.",
          "El derecho a un ambiente sano de la población.",
          "El derecho de la comunidad a la consulta previa.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("Los vecinos afectados por el derrame."),
          CARTA_NATURALEZA("El río mismo, demandado a su nombre."),
        ],
        titularExplica:
          "El titular es la NATURALEZA: se demanda a nombre del río su derecho a la restauración, que es INDEPENDIENTE de la indemnización a las personas afectadas.",
        retroAcierto:
          "Correcto. El titular es la naturaleza: se exige la restauración del río, independiente de la indemnización a las personas.",
        retroFallo:
          "Aquí el titular es la naturaleza: se demanda a nombre del río su restauración, distinta de la indemnización a las personas.",
        legal: {
          derecho: "Derechos de la naturaleza (restauración)",
          ley: "Constitución / COA",
          articulo: "Const. Arts. 71 y 72; COA Art. 6",
        },
      },
      {
        id: "ambiental-adultos-3",
        aspecto: "Ambiente sano",
        pistaThot:
          "Cuando los vecinos reclaman por SU salud frente a la contaminación, el titular es la persona, no el ecosistema.",
        enunciado:
          "Vecinos enfermos por la contaminación del aire de una industria reclaman por su salud y su entorno. ¿Qué derecho ejercen y quién es el titular?",
        opciones: [
          "El derecho a un ambiente sano: el titular es la persona/colectividad.",
          "Los derechos de la naturaleza del aire como sujeto.",
          "El derecho humano al agua del sector.",
          "El derecho a la consulta ambiental previa.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Los vecinos que enferman por el aire contaminado."),
          CARTA_NATURALEZA("El aire o el ecosistema como sujeto."),
        ],
        titularExplica:
          "El titular es la PERSONA/colectividad: el derecho a un ambiente sano protege la salud y la vida de las personas, no es el derecho del ecosistema como sujeto.",
        retroAcierto:
          "Correcto. Es el derecho a un ambiente sano: el titular es la persona/colectividad, no el ecosistema.",
        retroFallo:
          "El titular aquí es la persona: reclaman por su salud (ambiente sano), no a nombre del ecosistema como sujeto.",
        legal: {
          derecho: "Derecho a un ambiente sano",
          ley: "Constitución / COA",
          articulo: "Const. Art. 14; COA Art. 5",
        },
      },
      {
        id: "ambiental-adultos-4",
        aspecto: "Consulta ambiental",
        pistaThot:
          "Distractor fino: la consulta ambiental (Art. 398, a la comunidad) NO es lo mismo que la consulta previa a pueblos indígenas (Art. 57.7), que es una figura distinta.",
        enunciado:
          "El Estado autoriza una obra que afectará una cuenca sin consultar a la comunidad del área. ¿Qué derecho se omitió?",
        opciones: [
          "La consulta ambiental a la comunidad (decisión estatal que afecta el ambiente).",
          "La consulta previa a pueblos indígenas (Art. 57.7), que es una figura distinta.",
          "Los derechos de la naturaleza de la cuenca.",
          "El derecho humano al agua de los usuarios.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("La comunidad del área que debió ser consultada."),
          CARTA_NATURALEZA("La cuenca hidrográfica afectada."),
        ],
        titularExplica:
          "El titular es la COMUNIDAD (personas): se omitió la consulta ambiental del Art. 398. Cuidado con el distractor: la consulta previa indígena (Art. 57.7) es una figura distinta.",
        retroAcierto:
          "Correcto. Se omitió la consulta ambiental a la comunidad (Art. 398), distinta de la consulta previa indígena (Art. 57.7).",
        retroFallo:
          "Es la consulta ambiental del Art. 398 (a la comunidad). No la confundas con la consulta previa indígena del Art. 57.7.",
        legal: {
          derecho: "Consulta ambiental (vs. consulta previa indígena 57.7)",
          ley: "Constitución",
          articulo: "Const. Art. 398 (cercano: 57.7)",
        },
      },
      {
        id: "ambiental-adultos-5",
        aspecto: "Acceso a la justicia ambiental",
        pistaThot:
          "En materia ambiental cualquiera puede demandar sin interés directo, y la carga de probar que NO hay daño recae en quien gestiona la actividad (carga invertida).",
        enunciado:
          "Un ciudadano sin interés directo quiere demandar un posible daño ambiental. ¿Puede? Y si demanda, ¿quién debe probar?",
        opciones: [
          "Sí puede, sin interés directo; y la carga de probar que NO hay daño recae en el gestor de la actividad.",
          "No puede: solo quien tiene interés directo puede demandar daño ambiental.",
          "Puede, pero le toca a él probar todo el daño con certeza científica.",
          "Solo puede hacerlo el Estado, nunca un ciudadano.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Cualquier persona o comunidad, sin interés directo."),
          CARTA_NATURALEZA("La naturaleza dañada, en abstracto."),
        ],
        titularExplica:
          "La legitimación amplia es de las PERSONAS: cualquiera puede demandar sin interés directo en defensa del ambiente, y la carga de probar que no hay daño se invierte hacia el gestor.",
        retroAcierto:
          "Correcto. Cualquiera puede demandar sin interés directo; la carga de probar que NO hay daño recae en el gestor.",
        retroFallo:
          "En lo ambiental, cualquiera puede demandar sin interés directo, y la carga de prueba se invierte: el gestor debe probar que no hay daño.",
        legal: {
          derecho: "Acceso a la justicia ambiental (carga de prueba invertida)",
          ley: "Constitución / COA",
          articulo: "Const. Art. 397.1; COA Art. 9.4",
        },
      },
    ],
  },

  // ===========================================================================
  // NIVEL 4 · LIDERAZGO — "Litigio e incidencia: hallar el núcleo en la tensión".
  // PREMIUM · AMBOS toques · TODOS dilema · titular ambiguo a propósito · norma fina.
  // ===========================================================================
  {
    id: 4,
    slug: "liderazgo",
    nombre: "Liderazgo",
    edad: "Formación de liderazgo",
    tema: "Litigio e incidencia: hallar el núcleo en la tensión",
    cierrePax:
      "Maestría alcanzada. Hallaste el núcleo del derecho en la tensión: prohibiciones no absolutas, vigencia transitoria de la norma, restauración independiente de la indemnización, prelación del caudal ecológico y legitimación amplia con carga de prueba invertida. Listo para liderar la defensa del agua y la naturaleza.",
    acento: "var(--color-gold)", // dorado justicia: nivel experto
    muestraLey: true,
    premium: true,
    casos: [
      {
        id: "ambiental-liderazgo-1",
        // NOTA JURÍDICA: el Art. 407 literal (prohibición NO absoluta de
        // extracción en áreas protegidas, con excepción) queda PENDIENTE de
        // reconfirmar en el Registro Oficial. Mantener el contenido validado y
        // reconfirmar la cita literal antes de publicar.
        aspecto: "Áreas protegidas / derechos de la naturaleza",
        dilema: true,
        pistaThot:
          "La extracción en áreas protegidas NO está absolutamente prohibida: existe una excepción (Art. 407). El litigio se da sobre los derechos de la naturaleza del área.",
        enunciado:
          "En un área protegida declarada de interés nacional se proyecta una extracción. Un asesor afirma: “está absolutamente prohibida, no hay nada que litigar”. ¿Cuál es el núcleo jurídico?",
        opciones: [
          "La prohibición NO es absoluta (hay excepción): se litiga sobre los derechos de la naturaleza del área.",
          "Está absolutamente prohibida en todo caso, sin excepción posible.",
          "Es solo un tema de consulta ambiental a la comunidad.",
          "Es solo un tema de derecho humano al agua de la zona.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("La comunidad y los usuarios del área."),
          CARTA_NATURALEZA("El área protegida como naturaleza, sujeto de derechos."),
        ],
        titularExplica:
          "El titular nuclear es la NATURALEZA: se litigan los derechos del área protegida. El punto fino es que la prohibición no es absoluta (excepción del Art. 407), por lo que sí hay materia de litigio.",
        retroAcierto:
          "Correcto. La prohibición no es absoluta (excepción del Art. 407): el núcleo se litiga sobre los derechos de la naturaleza del área.",
        retroFallo:
          "El núcleo: la prohibición NO es absoluta (hay excepción, Art. 407) y se litiga sobre los derechos de la naturaleza, no solo consulta ni agua.",
        legal: {
          derecho: "Derechos de la naturaleza en áreas protegidas (prohibición no absoluta)",
          ley: "Constitución",
          articulo:
            "Const. Arts. 71-73, 396, 397.4 y 407 (Art. 407 literal: reconfirmar en R.O.)",
        },
      },
      {
        id: "ambiental-liderazgo-2",
        aspecto: "Prohibición de privatizar el agua",
        dilema: true,
        pistaThot:
          "La prohibición constitucional de privatizar el agua es plenamente vigente (Art. 318). La LORHUyA fue declarada inconstitucional por la FORMA, con efecto diferido: rige transitoriamente.",
        enunciado:
          "Litigas un caso de agua citando la LORHUyA. El opositor dice: “esa ley es inconstitucional, no sirve para nada”. ¿Cuál es el núcleo?",
        opciones: [
          "La prohibición de privatizar el agua es CONSTITUCIONAL (Art. 318); la LORHUyA rige transitoriamente (inconstitucional por la forma, efecto diferido).",
          "El opositor tiene razón: al ser inconstitucional, la ley no aplica en absoluto.",
          "El agua puede privatizarse mientras no haya una ley nueva.",
          "Solo es un problema de consulta ambiental, no de privatización.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("Las personas y comunidades titulares del derecho al agua."),
          CARTA_NATURALEZA("El agua como elemento de la naturaleza."),
        ],
        titularExplica:
          "El titular es PERSONA/comunidad: el derecho humano al agua y la prohibición de privatizarlo. El núcleo fino: esa prohibición es constitucional (Art. 318), y la LORHUyA rige de modo transitorio pese a su inconstitucionalidad por la forma (efecto diferido).",
        retroAcierto:
          "Correcto. La prohibición de privatizar es constitucional (Art. 318); la LORHUyA rige transitoriamente por el efecto diferido de su inconstitucionalidad formal.",
        retroFallo:
          "El núcleo: privatizar el agua está prohibido por la Constitución (Art. 318); la LORHUyA, inconstitucional por la forma, rige de modo transitorio (efecto diferido).",
        legal: {
          derecho: "Prohibición de privatizar el agua (vigencia transitoria de la LORHUyA)",
          ley: "Constitución / LORHUyA / Corte Constitucional",
          articulo:
            "Const. Art. 318; LORHUyA Arts. 57 y 86; Sentencia 45-15-IN/22 (reconfirmar estado de la nueva Ley de Aguas)",
        },
      },
      {
        id: "ambiental-liderazgo-3",
        aspecto: "Restauración vs. indemnización",
        dilema: true,
        pistaThot:
          "La restauración de la naturaleza (Art. 72) es INDEPENDIENTE de la indemnización a las personas: pagar a los afectados no extingue el deber de restaurar el ecosistema.",
        enunciado:
          "Tras un derrame, la empresa ofrece indemnizar a los afectados y “cerrar el caso”. Como líder de la defensa, ¿cuál es el núcleo que sostienes?",
        opciones: [
          "La restauración de la naturaleza (Art. 72) es independiente de la indemnización: la empresa debe restaurar el ecosistema aunque indemnice.",
          "Si indemniza a los afectados, el caso se cierra y no hay nada más que exigir.",
          "Solo cabe exigir la consulta ambiental que faltó.",
          "Solo cabe el derecho humano al agua de los vecinos.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("Los afectados que reciben la indemnización."),
          CARTA_NATURALEZA("El ecosistema dañado, titular de la restauración."),
        ],
        titularExplica:
          "El titular de la restauración es la NATURALEZA: el ecosistema tiene derecho a ser restaurado (Art. 72), con independencia de la indemnización que reciban las personas. Indemnizar no extingue el deber de restaurar.",
        retroAcierto:
          "Correcto. La restauración del ecosistema (Art. 72) es independiente de la indemnización: indemnizar no cierra el deber de restaurar.",
        retroFallo:
          "El núcleo: la restauración de la naturaleza (Art. 72) es independiente de la indemnización. Pagar a los afectados no extingue el deber de restaurar el ecosistema.",
        legal: {
          derecho: "Restauración de la naturaleza (independiente de la indemnización)",
          ley: "Constitución / COA",
          articulo: "Const. Arts. 72 y 396; COA Art. 9.9",
        },
      },
      {
        id: "ambiental-liderazgo-4",
        aspecto: "Prelación de usos del agua (caudal ecológico)",
        dilema: true,
        pistaThot:
          "Orden de prelación del agua: consumo humano (1), riego/soberanía alimentaria (2), caudal ecológico (3), actividad productiva (4). La agroexportación NO es soberanía alimentaria.",
        enunciado:
          "En plena sequía, con el consumo humano ya cubierto, se disputa el agua entre el riego de agroexportación y el caudal ecológico del río. ¿Qué prevalece?",
        opciones: [
          "El caudal ecológico del río prevalece sobre la actividad productiva; la agroexportación no es soberanía alimentaria.",
          "El riego de agroexportación, porque produce alimentos y divisas.",
          "Da igual: una vez cubierto el consumo humano, todo lo demás está al mismo nivel.",
          "El derecho humano al agua de la población, que aquí ya está cubierto.",
        ],
        correcta: 0,
        titularCorrecto: "naturaleza",
        titularCartas: [
          CARTA_PERSONA("Las empresas de agroexportación que piden riego."),
          CARTA_NATURALEZA("El río y su caudal ecológico (naturaleza/colectividad)."),
        ],
        titularExplica:
          "El titular nuclear es la NATURALEZA/colectividad: el caudal ecológico (orden 3) prevalece sobre la actividad productiva (orden 4). La agroexportación no cuenta como soberanía alimentaria, que tiene otra prioridad.",
        retroAcierto:
          "Correcto. El caudal ecológico (3) va antes que la actividad productiva (4); la agroexportación no es soberanía alimentaria.",
        retroFallo:
          "El núcleo: en la prelación, el caudal ecológico (3) prevalece sobre la actividad productiva (4). La agroexportación no es soberanía alimentaria.",
        legal: {
          derecho: "Prelación de usos del agua / caudal ecológico",
          ley: "Constitución / LORHUyA",
          articulo: "Const. Arts. 318 y 411; LORHUyA Art. 86",
        },
      },
      {
        id: "ambiental-liderazgo-5",
        aspecto: "Legitimación y carga de prueba",
        dilema: true,
        pistaThot:
          "Para litigar daño ambiental amplio: la legitimación es amplia (sin interés directo) y la carga de prueba se invierte hacia el gestor de la actividad.",
        enunciado:
          "Una organización va a litigar un daño ambiental extenso, pero duda si tiene legitimación y a quién le toca probar. ¿Cuál es el núcleo?",
        opciones: [
          "Legitimación amplia sin interés directo, y carga de prueba invertida: el gestor debe probar que no hubo daño.",
          "Necesita interés directo y debe probar ella todo el daño con certeza.",
          "Solo el Estado puede litigar; la organización no tiene legitimación.",
          "Es solo un tema de consulta ambiental previa, no de litigio.",
        ],
        correcta: 0,
        titularCorrecto: "persona",
        titularCartas: [
          CARTA_PERSONA("La organización / cualquier persona o comunidad."),
          CARTA_NATURALEZA("La naturaleza dañada, defendida en juicio."),
        ],
        titularExplica:
          "La legitimación amplia corresponde a las PERSONAS/comunidad: cualquiera puede litigar el daño ambiental sin interés directo, y la carga de prueba se invierte hacia el gestor, que debe probar que no hubo daño.",
        retroAcierto:
          "Correcto. Legitimación amplia sin interés directo y carga de prueba invertida: el gestor debe probar que no hubo daño.",
        retroFallo:
          "El núcleo: legitimación amplia (sin interés directo) y carga de prueba invertida hacia el gestor, que debe probar que no hubo daño.",
        legal: {
          derecho: "Legitimación amplia + carga de prueba invertida (daño ambiental)",
          ley: "Constitución / COA",
          articulo: "Const. Art. 397.1; COA Art. 9.5",
        },
      },
    ],
  },
];
