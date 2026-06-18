// Verificación de administrador (solo servidor). Un usuario es admin si:
//  - tiene el rol "admin" (en sessionClaims o en publicMetadata), O
//  - su correo es exactamente byrongmv@gmail.com.
import { auth, currentUser } from "@clerk/nextjs/server";

export const ADMIN_EMAIL = "byrongmv@gmail.com";

export async function esAdmin(): Promise<boolean> {
  // 1) Rol desde los claims de sesión (si el JWT de Clerk lo expone).
  const { sessionClaims } = await auth();
  const claims = sessionClaims as Record<string, unknown> | null;
  const meta = (claims?.metadata ?? claims?.publicMetadata) as
    | Record<string, unknown>
    | undefined;
  if (meta?.role === "admin" || claims?.role === "admin") return true;

  // 2) Respaldo: rol o correo desde el usuario actual.
  const user = await currentUser();
  if (!user) return false;

  const rol = (user.publicMetadata as Record<string, unknown> | undefined)?.role;
  if (rol === "admin") return true;

  const correos = user.emailAddresses?.map((e) => e.emailAddress) ?? [];
  return correos.includes(ADMIN_EMAIL);
}
