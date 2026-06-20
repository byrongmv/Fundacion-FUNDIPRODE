// Defensa ligera para rutas API: control de origen + rate limiting en memoria.
// Pensado para Vercel serverless SIN Redis ni servicios externos.

const ORIGENES_PERMITIDOS = new Set([
  "https://fundacionfundiprode.vercel.app", // producción
  "http://localhost:3000",                  // desarrollo
]);

// ── Control de origen (CORS del lado servidor) ───────────────────────────────
// Rechaza navegadores en sitios no autorizados. ponytail: solo frena navegadores
// (CORS es del navegador); un cliente no-navegador puede omitir/falsear Origin →
// el anti-bot real es el rate limit. Sin header Origin (same-origin o cliente
// no-navegador) se permite, para no romper las llamadas GET same-origin propias.
export function origenBloqueado(req: Request): Response | null {
  const origin = req.headers.get("origin");
  if (origin && !ORIGENES_PERMITIDOS.has(origin)) {
    return Response.json(
      { ok: false, error: "Origen no autorizado" },
      { status: 403 },
    );
  }
  return null;
}

// ── Rate limiting en memoria ─────────────────────────────────────────────────
// ponytail: el Map es per-instancia y se borra en cold start → en Vercel es
// protección BEST-EFFORT, no un límite global real. Upgrade a Upstash/Vercel KV
// si algún día se necesita enforcement distribuido.
type Cubo = { count: number; resetAt: number };
const cubos = new Map<string, Cubo>();

export function rateLimited(
  key: string,
  limite: number,
  ventanaMs: number,
): Response | null {
  const ahora = Date.now();
  const c = cubos.get(key);
  if (!c || ahora > c.resetAt) {
    cubos.set(key, { count: 1, resetAt: ahora + ventanaMs });
    return null; // permitido
  }
  if (c.count >= limite) {
    const retry = Math.ceil((c.resetAt - ahora) / 1000);
    return Response.json(
      { ok: false, error: "Demasiados intentos. Inténtalo más tarde." },
      { status: 429, headers: { "Retry-After": String(retry) } },
    );
  }
  c.count++;
  return null; // permitido
}

// IP del cliente. En Vercel viene en x-forwarded-for (NextRequest.ip ya no existe).
export function getIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export const UNA_HORA = 60 * 60 * 1000;
