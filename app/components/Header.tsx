"use client";

// Header global: cliente porque necesita useState (menú, dropdown, modal).
// Diseño tech/HUD azul profundo, coherente con el resto de la plataforma.
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth, UserButton } from "@clerk/nextjs";
import DonateModal from "./DonateModal";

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

const POPPINS = { fontFamily: "var(--font-title), sans-serif" } as const;

export default function Header() {
  const { isSignedIn } = useAuth();
  const [proyectosOpen, setProyectosOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#041d2c]/95 backdrop-blur-md border-b border-[#0089fe]/20 shadow-[0_4px_20px_rgba(2,14,23,0.45)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6" style={{ minHeight: "68px" }}>
          {/* Logotipo: logo redondo + nombre */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png"
              alt="FUNDIPRODE"
              width={44}
              height={44}
              className="rounded-full ring-1 ring-[#c99a3a]/40"
              style={{ boxShadow: "0 0 16px rgba(201,154,58,0.3)" }}
              priority
            />
            <span
              style={POPPINS}
              className="text-[#EEF6FB] font-bold text-lg tracking-tight hidden sm:inline"
            >
              FUNDIPRODE
            </span>
          </Link>

          {/* Navegación de escritorio */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-[#9FC0D6] hover:text-[#EEF6FB] text-sm font-medium transition-colors"
            >
              Inicio
            </Link>

            {/* Dropdown de Proyectos */}
            <div className="relative">
              <button
                onClick={() => setProyectosOpen(!proyectosOpen)}
                className="text-[#9FC0D6] hover:text-[#EEF6FB] text-sm font-medium flex items-center gap-1 transition-colors"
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
                  <div className="absolute top-full left-0 mt-2 w-56 bg-[#0a3550] border border-[#0089fe]/25 rounded-xl shadow-[0_12px_30px_rgba(2,14,23,0.55)] py-1 z-40">
                    {proyectos.map((p) => (
                      <Link
                        key={p.nombre}
                        href={p.href}
                        onClick={() => setProyectosOpen(false)}
                        className="block px-4 py-2.5 text-sm text-[#9FC0D6] hover:bg-[#0089fe]/15 hover:text-[#EEF6FB] transition-colors"
                      >
                        {p.nombre}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            <Link
              href="/#quienes-somos"
              className="text-[#9FC0D6] hover:text-[#EEF6FB] text-sm font-medium transition-colors"
            >
              Quiénes Somos
            </Link>
            <Link
              href="/contacto"
              className="text-[#9FC0D6] hover:text-[#EEF6FB] text-sm font-medium transition-colors"
            >
              Contacto
            </Link>
            <Link
              href="/agenda"
              style={POPPINS}
              className="text-[#042016] bg-gradient-to-br from-[#4D8F6B] to-[#2e6b4f] text-sm font-semibold px-4 py-2 rounded-lg shadow-[0_0_16px_rgba(77,143,107,0.32)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              📅 Agendar Cita
            </Link>
          </nav>

          {/* Zona de acciones: Donar + Auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Botón Donar — siempre visible */}
            <button
              onClick={() => setDonateOpen(true)}
              style={POPPINS}
              className="text-[#06283D] bg-gradient-to-br from-[#e0b73e] to-[#c99a3a] text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg shadow-[0_0_16px_rgba(201,154,58,0.35)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              💛 <span className="hidden sm:inline">Donar</span>
            </button>

            {/* Auth: UserButton si hay sesión, o botones de acceso */}
            {isSignedIn ? (
              <UserButton />
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="hidden sm:inline-flex text-sm font-medium text-[#EEF6FB] border border-[#0089fe]/55 hover:bg-[#0089fe]/12 px-3 py-2 rounded-lg transition-all duration-200 active:scale-95"
                >
                  Acceso Gratuito
                </Link>
                <Link
                  href="/pago"
                  style={POPPINS}
                  className="text-sm font-semibold text-[#042016] bg-gradient-to-br from-[#4D8F6B] to-[#2e6b4f] px-3 py-2 rounded-lg shadow-[0_0_16px_rgba(77,143,107,0.3)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  Premium ★
                </Link>
              </>
            )}

            {/* Toggle menú móvil */}
            <button
              className="md:hidden text-[#9FC0D6] hover:text-[#EEF6FB] p-1"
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
          <div className="md:hidden border-t border-[#0089fe]/20 bg-[#041d2c] px-4 py-3 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block text-[#9FC0D6] hover:text-[#EEF6FB] py-2 text-sm font-medium"
            >
              Inicio
            </Link>
            <div className="py-2">
              <p className="text-xs font-semibold text-[#9FC0D6]/60 uppercase tracking-wide mb-1">
                Proyectos
              </p>
              {proyectos.map((p) => (
                <Link
                  key={p.nombre}
                  href={p.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-[#9FC0D6] hover:text-[#EEF6FB] pl-3 py-1.5 text-sm"
                >
                  {p.nombre}
                </Link>
              ))}
            </div>
            <Link
              href="/#quienes-somos"
              onClick={() => setMobileOpen(false)}
              className="block text-[#9FC0D6] hover:text-[#EEF6FB] py-2 text-sm font-medium"
            >
              Quiénes Somos
            </Link>
            <Link
              href="/contacto"
              onClick={() => setMobileOpen(false)}
              className="block text-[#9FC0D6] hover:text-[#EEF6FB] py-2 text-sm font-medium"
            >
              Contacto
            </Link>
            <Link
              href="/agenda"
              onClick={() => setMobileOpen(false)}
              className="block text-[#e0b73e] hover:text-[#EEF6FB] py-2 text-sm font-semibold"
            >
              📅 Agendar Cita
            </Link>
            {!isSignedIn && (
              <div className="pt-2 flex gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center text-sm font-medium text-[#EEF6FB] border border-[#0089fe]/55 px-3 py-2 rounded-lg"
                >
                  Acceso Gratuito
                </Link>
                <Link
                  href="/pago"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center text-sm font-semibold text-[#042016] bg-gradient-to-br from-[#4D8F6B] to-[#2e6b4f] px-3 py-2 rounded-lg"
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
