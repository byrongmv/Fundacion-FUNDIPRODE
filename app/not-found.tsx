import Link from "next/link";
import Image from "next/image";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

export const metadata = {
  title: "Página no encontrada — FUNDIPRODE",
};

// Página 404: Pax (logros) grande y flotante. Sin HUD azul (no es zona de juego).
export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-gradient-to-b from-emerald-50 to-white px-4 text-center">
      <Image
        src={`${IMG}/Pax.png`}
        alt="Pax"
        width={220}
        height={220}
        className="h-[180px] w-auto avatar-float"
        priority
      />
      <p className="max-w-md font-[family-name:var(--font-title)] text-xl sm:text-2xl font-bold text-gray-900">
        Esta página voló muy lejos… pero tus derechos siguen aquí
      </p>
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4D8F6B] px-7 py-3 font-[family-name:var(--font-title)] font-semibold text-white shadow-md transition-all hover:brightness-110 hover:scale-105 active:scale-95"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
