// "Mi Perfil de Guardián" — página privada con el progreso del usuario.
// Server Component: protege con Clerk (auth + redirect, igual que el dashboard),
// lee el progreso y delega el render visual al componente cliente.
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { leerProgresoUsuario, calcularResumen } from "@/lib/progreso";
import MiPerfilCliente from "./MiPerfilCliente";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mi Perfil de Guardián — FUNDIPRODE",
};

export default async function MiPerfilPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const registros = await leerProgresoUsuario(userId);
  const resumen = calcularResumen(registros);

  return <MiPerfilCliente resumen={resumen} />;
}
