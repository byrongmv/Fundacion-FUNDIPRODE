// Página protegida: redirige a /sign-in si no hay sesión activa
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import DonateButton from "../components/DonateButton";

type UserRole = "free" | "premium" | "admin";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const roleBadge: Record<UserRole, { label: string; className: string }> = {
  free: {
    label: "Gratuito",
    className: "bg-gray-100 text-gray-700 border border-gray-300",
  },
  premium: {
    label: "Premium ★",
    className: "bg-amber-100 text-amber-800 border border-amber-300",
  },
  admin: {
    label: "Administrador",
    className: "bg-emerald-100 text-emerald-800 border border-emerald-300",
  },
};

const proyectos = [
  {
    nombre: "Derechos en Línea (MOOCs)",
    imagen: `${IMG}/Logo%20proyecto%20derechos%20en%20linea.jpeg`,
    href: "/proyectos/derechos-en-linea",
    activo: true,
    proximo: false,
  },
  {
    nombre: "Escuela Itinerante",
    imagen: `${IMG}/Logo%20Proyecto%20Escuela%20Itinerante%20de%20Derechos.jpeg`,
    href: "/proyectos/escuela-itinerante",
    activo: true,
    proximo: false,
  },
  {
    nombre: "Mueve y Emprende 360°",
    imagen: `${IMG}/Logo%20Proyecto%20Mueve.jpeg`,
    href: "/proyectos/mueve-emprende",
    activo: true,
    proximo: false,
  },
  {
    nombre: "Yanapay Digital",
    imagen: `${IMG}/Logo%20Proyecto%20Yanapay%20Digital.jpeg`,
    href: "/proyectos/yanapay-digital",
    activo: true,
    proximo: false,
  },
  {
    nombre: "Centro de Mediación",
    imagen: `${IMG}/Logo%20Proyecto%20Centro%20de%20Mediacion%20FUNDIPRODE.jpeg`,
    href: "/proyectos/centro-mediacion",
    activo: true,
    proximo: true,
  },
  {
    nombre: "Guardianes",
    imagen: `${IMG}/Logo%20Proyecto%20Guardianes.jpeg`,
    href: "/proyectos/guardianes",
    activo: true,
    proximo: true,
  },
];

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();
  const role = ((user?.publicMetadata?.role as UserRole) || "free") as UserRole;
  const badge = roleBadge[role];
  const firstName = user?.firstName || user?.username || "Usuario";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* ===== CABECERA DEL DASHBOARD ===== */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 mb-8 border border-gray-100 shadow-md overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700" />
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Bienvenido, {firstName} 👋
              </h1>
              <p className="text-gray-500 mt-1 text-sm">
                Tu panel de aprendizaje en FUNDIPRODE — Derechos en Línea
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={`${badge.className} text-sm font-semibold px-4 py-1.5 rounded-full`}
              >
                {badge.label}
              </span>

              {role === "free" && (
                <Link
                  href="/pago"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
                >
                  Actualizar a Premium ★
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ===== PROYECTOS ===== */}
        <h2 className="text-lg font-bold text-gray-800 mb-4 px-1">
          Mis Proyectos
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {proyectos.map((p) => (
            <div
              key={p.nombre}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {p.proximo && (
                <div className="flex justify-end mb-2">
                  <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    Próximamente
                  </span>
                </div>
              )}

              <div className="flex justify-center mb-4">
                <div className="relative h-20 w-20 bg-gray-50 rounded-xl shadow-sm overflow-hidden">
                  <Image
                    src={p.imagen}
                    alt={p.nombre}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </div>
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-3">
                {p.nombre}
              </h3>

              {p.activo ? (
                <Link
                  href={p.href}
                  className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  Ver proyecto →
                </Link>
              ) : (
                <span className="text-gray-400 text-sm">En desarrollo</span>
              )}
            </div>
          ))}
        </div>

        {/* ===== SECCIÓN DONAR ===== */}
        <div className="bg-gradient-to-br from-amber-50 to-amber-100/60 border border-amber-200 rounded-3xl p-6 sm:p-8 text-center shadow-sm">
          <p className="text-gray-700 text-base mb-4 font-medium">
            ¿Quieres apoyar a más personas en el conocimiento de sus derechos?
          </p>
          <DonateButton />
        </div>
      </div>
    </div>
  );
}
