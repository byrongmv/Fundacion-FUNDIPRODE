"use client";

// Hook cliente que lee el rol del usuario desde los metadatos públicos de Clerk.
// El rol se asigna manualmente desde el dashboard de Clerk en publicMetadata: { role: "free" | "premium" | "admin" }
// Por defecto devuelve "free" si no hay rol asignado.
import { useUser } from "@clerk/nextjs";

export type UserRole = "free" | "premium" | "admin";

export function useRole(): UserRole {
  const { user } = useUser();
  return (user?.publicMetadata?.role as UserRole) ?? "free";
}
