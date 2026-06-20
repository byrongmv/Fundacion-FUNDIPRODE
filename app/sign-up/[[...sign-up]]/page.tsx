"use client";

import { useState } from "react";
import { SignUp } from "@clerk/nextjs";
import { Users } from "lucide-react";
import AuthSidePanel from "@/app/components/AuthSidePanel";

// Política de Privacidad (LOPDP) — abre en pestaña nueva.
const POLITICA_URL =
  "https://drive.google.com/file/d/1mcPW8OiybuWmXogM-bIQZycLwZ6m9qgx/view?usp=drive_link";

export default function SignUpPage() {
  // Consentimiento legal obligatorio. Mientras no esté marcado, el formulario
  // de Clerk queda bloqueado (no se modifica la lógica de auth de Clerk: solo
  // se desactiva la interacción con un "gate" visual controlado por React).
  const [aceptado, setAceptado] = useState(false);

  return (
    <div className="min-h-dvh grid lg:grid-cols-2">
      {/* Columna izquierda: contenido persuasivo */}
      <AuthSidePanel
        titulo={
          <>
            Aprende tus derechos.{" "}
            <span className="text-[#4D8F6B]">Juega.</span>{" "}
            <span className="text-[#C99A3A]">Certifícate.</span>
          </>
        }
        subtitulo="Únete a la plataforma donde la justicia se aprende jugando. Crea tu cuenta en 30 segundos y accede a juegos interactivos, MOOCs y tu certificado digital oficial."
      />

      {/* Columna derecha: consentimiento + formulario de Clerk */}
      <div className="flex flex-col items-center justify-start gap-5 bg-white px-4 py-8 sm:py-12">
        {/* Checkbox legal obligatorio (LOPDP) */}
        <div className="w-full max-w-md">
          <label className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={aceptado}
              onChange={(e) => setAceptado(e.target.checked)}
              className="mt-1 h-5 w-5 flex-shrink-0 accent-[#4D8F6B]"
              aria-describedby="aviso-legal"
            />
            <span
              id="aviso-legal"
              className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-700"
            >
              Acepto la{" "}
              <a
                href={POLITICA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0089FE] underline hover:text-[#006fcc]"
              >
                Política de Privacidad
              </a>{" "}
              y autorizo el tratamiento de mis datos personales conforme a la Ley
              Orgánica de Protección de Datos Personales del Ecuador (LOPDP).
              Entiendo que mis datos se usarán para comunicaciones educativas y
              ofertas de FUNDIPRODE.
            </span>
          </label>
          {!aceptado && (
            <p
              role="status"
              className="mt-2 font-[family-name:var(--font-body)] text-xs font-medium text-amber-700"
            >
              Debes aceptar la Política de Privacidad para crear tu cuenta.
            </p>
          )}
        </div>

        {/* Formulario de Clerk — bloqueado hasta aceptar la política */}
        <div
          aria-disabled={!aceptado}
          className={`w-full max-w-md transition-opacity duration-200 ${
            aceptado ? "" : "pointer-events-none select-none opacity-50"
          }`}
        >
          <SignUp />
        </div>

        {/* Prueba social */}
        <div className="flex items-center gap-2 font-[family-name:var(--font-body)] text-sm font-medium text-[#4D8F6B]">
          <Users className="h-4 w-4" aria-hidden="true" />
          ¡Sé parte de los primeros estudiantes en la plataforma!
        </div>
      </div>
    </div>
  );
}
