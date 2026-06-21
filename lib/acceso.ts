// Verificación de rol en el SERVIDOR (auth() de Clerk). NUNCA confíes en el rol
// del cliente (useRole) para gatear contenido pagado: esta es la frontera real.
import { auth, currentUser } from "@clerk/nextjs/server";
import { ADMIN_EMAIL } from "@/lib/admin";

export type Rol = "free" | "premium" | "admin";

export async function rolServidor(): Promise<Rol> {
  // 1) Rol desde los claims de sesión (JWT de Clerk).
  const { sessionClaims } = await auth();
  const claims = sessionClaims as Record<string, unknown> | null;
  const meta = (claims?.metadata ?? claims?.publicMetadata) as
    | Record<string, unknown>
    | undefined;
  const rolClaim = (meta?.role ?? claims?.role) as string | undefined;
  if (rolClaim === "admin") return "admin";
  if (rolClaim === "premium") return "premium";

  // 2) Respaldo: usuario actual (rol en metadata o correo admin).
  const user = await currentUser();
  if (!user) return "free";
  const rol = (user.publicMetadata as Record<string, unknown> | undefined)?.role;
  const correos = user.emailAddresses?.map((e) => e.emailAddress) ?? [];
  if (rol === "admin" || correos.includes(ADMIN_EMAIL)) return "admin";
  if (rol === "premium") return "premium";
  return "free";
}

export async function esPremium(): Promise<boolean> {
  return (await rolServidor()) !== "free";
}
