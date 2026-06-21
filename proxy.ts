import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Rutas premium con el NIVEL en el último segmento del path.
// Se exige login (a nivel Edge) solo si nivel >= 2; el nivel 1 es gratis y libre.
const conNivel = createRouteMatcher([
  "/api/cursos/(.*)",
  "/api/juegos/(.*)", // Capa B (aún por construir): ya queda cubierto
  "/proyectos/derechos-en-linea/moocs/(.*)",
]);

// Rutas premium SIN nivel en el path → siempre exigen login.
const siemprePremium = createRouteMatcher(["/api/workbooks/(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  // Primera línea de defensa: exigir SESIÓN antes de llegar al componente/route.
  // El rol premium concreto lo verifica cada API/página (esPremium server-side).
  if (siemprePremium(req)) {
    await auth.protect();
    return;
  }

  if (conNivel(req)) {
    const nivel = Number(req.nextUrl.pathname.split("/").filter(Boolean).pop());
    if (Number.isInteger(nivel) && nivel >= 2) {
      await auth.protect();
    }
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for Clerk's auto-proxy path
    "/__clerk/:path*",
    "/(api|trpc)(.*)",
  ],
};
