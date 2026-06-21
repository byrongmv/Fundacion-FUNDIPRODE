import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// CSP ajustada al stack: Clerk (auth), YouTube (videos embebidos), Tailwind/
// framer (estilos inline). ponytail: CSP estático sin nonces → 'unsafe-inline'
// en script-src es obligado por esta vía; la versión fuerte (nonces) exige
// proxy.ts + render dinámico global. Subir a nonces solo si se necesita.
//
// ⚠️ PRODUCCIÓN CLERK: hoy se cubre el dominio de DESARROLLO (*.clerk.accounts.dev).
// Al migrar Clerk a producción (dominio clerk.<tu-dominio>), AGREGARLO a
// script-src y connect-src, o el login se romperá en producción.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://*.clerk.accounts.dev https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://img.clerk.com https://i.ytimg.com",
  "font-src 'self'",
  "connect-src 'self' https://*.clerk.accounts.dev https://clerk-telemetry.com",
  "frame-src 'self' https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // upgrade-insecure-requests solo en producción (rompería http://localhost).
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  // Incluye los HTML de MOOCs (fuera de public/) en el bundle serverless,
  // para que fs.readFile los encuentre en Vercel. Glob de ruta → archivos.
  outputFileTracingIncludes: {
    "/api/cursos/**": ["./private/cursos/**"],
    "/api/workbooks/**": ["./private/workbooks/**"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // unload=*: reactiva el evento unload (Chrome lo desactiva por
          // defecto). Clerk lo usa; sin esto la consola muestra warnings de
          // Permissions-Policy. Bajo impacto: unload es de ciclo de vida, no
          // un permiso sensible (cámara/ubicación).
          { key: "Permissions-Policy", value: "unload=*" },
          // Report-Only: el navegador REPORTA violaciones en consola pero NO
          // bloquea. Para activar el bloqueo, cambiar la clave a
          // "Content-Security-Policy" (sin el sufijo -Report-Only).
          { key: "Content-Security-Policy-Report-Only", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
