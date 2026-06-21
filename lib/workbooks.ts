// Workbooks Premium de Escuela Itinerante: id público → archivo en disco.
// Solo se sirven los ids presentes aquí (evita path traversal). El workbook
// de NNA es gratis y se queda en public/ (no entra a este mapa).
// 'archivo' es el nombre REAL en disco (con espacios/(1)), no URL-encoded.
export const WORKBOOKS_PREMIUM: Record<string, { nombre: string; archivo: string }> = {
  "ambiental":         { nombre: "Derecho Ambiental",        archivo: "workbook_derecho_ambiental.pdf" },
  "derechos-en-linea": { nombre: "Derechos en Línea",        archivo: "workbook_derechos_en_linea (1).pdf" },
  "genero-laboral":    { nombre: "Género y Trabajo",         archivo: "workbook_genero_laboral.pdf" },
  "mecanismos":        { nombre: "Mecanismos de Protección", archivo: "workbook_mecanismos.pdf" },
};
