import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

// Datos personales de donantes pioneros: en data/ (raíz, privado), NUNCA en
// /public (sería descargable por HTTP). Mismo patrón que data/citas.json.
const DATA_PATH = path.join(process.cwd(), "data", "donantes.json");

type Donante = {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  mensaje: string;
  creadaEn: string;
};

async function leerDonantes(): Promise<Donante[]> {
  try {
    return JSON.parse(await fs.readFile(DATA_PATH, "utf-8"));
  } catch {
    return [];
  }
}

async function guardarDonantes(data: Donante[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
}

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

  const data = await leerDonantes();
  const donante: Donante = {
    id: `donante_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    nombre,
    correo,
    telefono,
    mensaje,
    creadaEn: new Date().toISOString(),
  };
  data.push(donante);
  await guardarDonantes(data);

  return Response.json({ ok: true, donante });
}
