// Panel de administración del blog. Protegido en el servidor: si el usuario no
// es admin (rol admin o correo byrongmv@gmail.com), redirige a /sign-in.
import { redirect } from "next/navigation";
import { esAdmin } from "@/lib/admin";
import { listarTodos } from "@/lib/blog";
import AdminBlogCliente from "./AdminBlogCliente";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin · Blog — FUNDIPRODE",
  robots: { index: false, follow: false },
};

export default async function AdminBlogPage() {
  if (!(await esAdmin())) {
    redirect("/sign-in");
  }

  const articulos = await listarTodos();
  return <AdminBlogCliente articulosIniciales={articulos} />;
}
