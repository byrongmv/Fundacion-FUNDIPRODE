// Conexión a Postgres (Neon) vía driver serverless HTTP — apta para Vercel.
// `sql` es una tagged template PARAMETRIZADA (segura contra inyección SQL):
//   const filas = await sql`select * from donors where id = ${id}`
// Los valores interpolados (${...}) viajan como parámetros, nunca concatenados.
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  // Falla temprano y claro si la variable no está cargada (local o Vercel).
  throw new Error("Falta DATABASE_URL en el entorno");
}

export const sql = neon(process.env.DATABASE_URL);
