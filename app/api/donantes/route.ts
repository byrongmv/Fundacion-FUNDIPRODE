import { NextRequest } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Cuerpo de la solicitud inválido" },
      { status: 400 },
    );
  }

  const nombre = String(body.nombre ?? "").trim();
  const correo = String(body.correo ?? "").trim();
  const telefono = String(body.telefono ?? "").trim();
  const mensaje = String(body.mensaje ?? "").trim();
  const acepta = body.acepta === true;

  // Validación: nombre, correo y consentimiento son obligatorios.
  if (!nombre || !correo || !acepta) {
    return Response.json(
      { ok: false, error: "Faltan campos requeridos o falta el consentimiento" },
      { status: 400 },
    );
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) {
    return Response.json(
      { ok: false, error: "El correo no es válido" },
      { status: 400 },
    );
  }

  // consentimiento = acepta (aquí siempre true, es obligatorio); se sella la fecha.
  const filas = await sql`
    insert into donors (nombre, correo, telefono, mensaje, consentimiento, consentimiento_en)
    values (${nombre}, ${correo}, ${telefono || null}, ${mensaje || null}, ${acepta}, now())
    returning id, nombre, correo, telefono, mensaje, creada_en
  `;

  return Response.json({ ok: true, donante: filas[0] });
}
