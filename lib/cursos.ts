// Módulos MOOC: slug público → nombre de archivo base en private/cursos/.
// Solo se sirven los slugs presentes aquí (evita path traversal).
// OJO: 'archivo' es el nombre REAL en disco (con espacios), no URL-encoded,
// porque se lee con fs, no por HTTP.
export const MODULOS_CURSO: Record<string, { nombre: string; archivo: string }> = {
  ambiental:        { nombre: "Derechos Ambientales",                archivo: "derechos_en_linea_ambiental" },
  ciberseguridad:   { nombre: "Ciberseguridad y Derechos Digitales", archivo: "derechos_en_linea_ciberseguridad (2)" },
  "genero-laboral": { nombre: "Derechos de Género y Laborales",      archivo: "derechos_en_linea_genero_laboral" },
  mecanismos:       { nombre: "Mecanismos de Protección",            archivo: "derechos_en_linea_mecanismos" },
  nna:              { nombre: "Derechos de NNA",                      archivo: "derechos_en_linea_nna" },
};

// Nivel 1 = gratis para todos; niveles 2-4 = premium.
export const NIVEL_GRATIS = 1;
