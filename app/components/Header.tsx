"use client";

// Header global: cliente porque necesita useState (menú, dropdown, modal)
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth, useUser, UserButton } from "@clerk/nextjs";
import DonateModal from "./DonateModal";
import h from "../destacadoHud.module.css";

const proyectos = [
  {
    nombre: "Derechos en Línea",
    href: "/proyectos/derechos-en-linea",
  },
  { nombre: "Escuela Itinerante", href: "/proyectos/escuela-itinerante" },
  { nombre: "Mueve y Emprende 360°", href: "/proyectos/mueve-emprende" },
  { nombre: "Yanapay Digital", href: "/proyectos/yanapay-digital" },
  { nombre: "Centro de Mediación", href: "/proyectos/centro-mediacion" },
  { nombre: "Guardianes", href: "/proyectos/guardianes" },
];

export default function Header() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  // Admin: rol "admin" en Clerk o correo del administrador.
  const esAdmin =
    user?.publicMetadata?.role === "admin" ||
    (user?.emailAddresses?.some(
      (e) => e.emailAddress === "byrongmv@gmail.com",
    ) ??
      false);
  const [proyectosOpen, setProyectosOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-md">
        <div className="flex items-center justify-between w-full min-h-[60px] sm:min-h-[80px] md:min-h-[100px] pr-3 sm:pr-4" style={{ paddingLeft: 0 }}>
          {/* Logotipo circular de FUNDIPRODE (tamaño responsivo). */}
          <Link href="/" className="flex items-center flex-shrink-0" style={{ margin: 0 }}>
            <Image
              src="/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png"
              alt="FUNDIPRODE"
              width={120}
              height={120}
              className="block ml-3 sm:ml-4 h-11 w-11 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-full object-contain"
              priority
            />
          </Link>

          {/* Navegación de escritorio */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors"
            >
              Inicio
            </Link>

            {/* Dropdown de Proyectos */}
            <div className="relative">
              <button
                onClick={() => setProyectosOpen(!proyectosOpen)}
                className="text-gray-600 hover:text-emerald-600 text-sm font-medium flex items-center gap-1 transition-colors"
              >
                Proyectos
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    proyectosOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {proyectosOpen && (
                <>
                  {/* Capa para cerrar al hacer clic afuera */}
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setProyectosOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-1 z-40">
                    {proyectos.map((p) => {
                      const destacado =
                        p.href === "/proyectos/derechos-en-linea";

                      // "Derechos en Línea": resaltado con el mismo look HUD de
                      // su área (azul profundo, glow, corner-bracket dorado).
                      if (destacado) {
                        return (
                          <Link
                            key={p.nombre}
                            href={p.href}
                            onClick={() => setProyectosOpen(false)}
                            className={h.enlaceHud}
                          >
                            <span className={h.estrella} aria-hidden="true">
                              ✦
                            </span>
                            {p.nombre}
                          </Link>
                        );
                      }

                      // Resto de proyectos: estilo institucional del menú.
                      return (
                        <Link
                          key={p.nombre}
                          href={p.href}
                          onClick={() => setProyectosOpen(false)}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          {p.nombre}
                        </Link>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <Link
              href="/#quienes-somos"
              className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors"
            >
              Quiénes Somos
            </Link>
            <Link
              href="/contacto"
              className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors"
            >
              Contacto
            </Link>
            <Link
              href="/blog"
              className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors"
            >
              Blog
            </Link>
            {esAdmin && (
              <Link
                href="/admin/blog"
                className="text-amber-700 hover:text-amber-900 text-sm font-semibold transition-colors"
              >
                Admin Blog
              </Link>
            )}
            <Link
              href="/agenda"
              className="text-white bg-emerald-600 hover:bg-emerald-700 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
            >
              📅 Agendar Cita
            </Link>
          </nav>

          {/* Zona de acciones: Donar + Auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Botón de apoyo — siempre visible, lleva a la landing /donar */}
            <Link
              href="/donar"
              className="inline-flex items-center justify-center min-h-[44px] bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-3 sm:px-4 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
            >
              💛 <span className="hidden sm:inline">Apoya nuestra causa</span>
            </Link>

            {/* Auth: UserButton si hay sesión, o botones de acceso */}
            {isSignedIn ? (
              <UserButton />
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="hidden sm:inline-flex items-center justify-center min-h-[44px] text-sm font-medium text-emerald-700 hover:text-emerald-900 border-2 border-emerald-600 hover:border-emerald-800 px-3 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  Acceso Gratuito
                </Link>
                <Link
                  href="/pago"
                  className="inline-flex items-center justify-center min-h-[44px] text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  Premium ★
                </Link>
              </>
            )}

            {/* Toggle menú móvil */}
            <button
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-gray-600 hover:text-gray-900"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    mobileOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block text-gray-700 hover:text-emerald-700 py-2 text-sm font-medium"
            >
              Inicio
            </Link>
            <div className="py-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                Proyectos
              </p>
              {proyectos.map((p) => (
                <Link
                  key={p.nombre}
                  href={p.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-gray-700 hover:text-emerald-700 pl-3 py-1.5 text-sm"
                >
                  {p.nombre}
                </Link>
              ))}
            </div>
            <Link
              href="/#quienes-somos"
              onClick={() => setMobileOpen(false)}
              className="block text-gray-700 hover:text-emerald-700 py-2 text-sm font-medium"
            >
              Quiénes Somos
            </Link>
            <Link
              href="/contacto"
              onClick={() => setMobileOpen(false)}
              className="block text-gray-700 hover:text-emerald-700 py-2 text-sm font-medium"
            >
              Contacto
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block text-gray-700 hover:text-emerald-700 py-2 text-sm font-medium"
            >
              Blog
            </Link>
            {esAdmin && (
              <Link
                href="/admin/blog"
                onClick={() => setMobileOpen(false)}
                className="block text-amber-700 hover:text-amber-900 py-2 text-sm font-semibold"
              >
                Admin Blog
              </Link>
            )}
            <Link
              href="/agenda"
              onClick={() => setMobileOpen(false)}
              className="block text-emerald-700 hover:text-emerald-900 py-2 text-sm font-semibold"
            >
              📅 Agendar Cita
            </Link>
            {!isSignedIn && (
              <div className="pt-2 flex gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center min-h-[44px] text-center text-sm font-medium text-emerald-700 border border-emerald-600 px-3 py-2 rounded-lg"
                >
                  Acceso Gratuito
                </Link>
                <Link
                  href="/pago"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center min-h-[44px] text-center text-sm font-semibold bg-emerald-600 text-white px-3 py-2 rounded-lg"
                >
                  Premium ★
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Modal de donación — se monta fuera del header para evitar z-index issues */}
      {donateOpen && <DonateModal onClose={() => setDonateOpen(false)} />}
    </>
  );
}
