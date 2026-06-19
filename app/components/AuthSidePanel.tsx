import Image from "next/image";
import { Gamepad2, Award, CheckCircle2 } from "lucide-react";

/**
 * Columna persuasiva compartida por las pantallas de Registro e Inicio de
 * sesión. Presentacional (sin estado). Marca FUNDIPRODE: verde institucional
 * #4D8F6B, dorado #C99A3A, Poppins (títulos) / Inter (cuerpo). NO usa el azul
 * HUD #06283D (exclusivo de la zona de juegos).
 */

const beneficios = [
  { Icono: Gamepad2, texto: "5 mundos de juego interactivos" },
  { Icono: Award, texto: "Insignias y certificados digitales" },
  { Icono: CheckCircle2, texto: "Nivel 1 completamente gratis" },
];

export default function AuthSidePanel({
  titulo,
  subtitulo,
}: {
  titulo: React.ReactNode;
  subtitulo: string;
}) {
  return (
    <div className="flex flex-col justify-center gap-7 bg-gradient-to-b from-emerald-50 via-white to-white px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
      {/* Logo */}
      <Image
        src="/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png"
        alt="FUNDIPRODE"
        width={72}
        height={72}
        className="rounded-full shadow-md ring-2 ring-emerald-100"
        priority
      />

      {/* Título y subtítulo */}
      <div className="space-y-4">
        <h1 className="font-[family-name:var(--font-title)] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-gray-900">
          {titulo}
        </h1>
        <p className="font-[family-name:var(--font-body)] text-base sm:text-lg leading-relaxed text-gray-600 max-w-md">
          {subtitulo}
        </p>
      </div>

      {/* Themis (justicia), embajadora de la pantalla de acceso */}
      <Image
        src="/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/Themis.png"
        alt="Themis"
        width={120}
        height={120}
        className="h-[100px] w-auto avatar-fadein"
      />

      {/* Video de la plataforma (Short vertical 9:16) */}
      <div className="w-full max-w-[280px]">
        <iframe
          src="https://www.youtube.com/embed/ye7mlsXy510"
          title="FUNDIPRODE - Derechos en Línea"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: "100%", aspectRatio: "9/16", borderRadius: "12px", border: "none" }}
        />
      </div>

      {/* Beneficios */}
      <ul className="space-y-3 max-w-md">
        {beneficios.map(({ Icono, texto }) => (
          <li key={texto} className="flex items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#4D8F6B]/10 text-[#4D8F6B]">
              <Icono className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-[family-name:var(--font-body)] text-sm sm:text-base font-medium text-gray-800">
              {texto}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
