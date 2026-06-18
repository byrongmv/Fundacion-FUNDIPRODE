import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Gamepad2,
  Star,
  Shield,
  Scale,
  Leaf,
  Baby,
  Monitor,
  type LucideIcon,
} from "lucide-react";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

// Sección "¿Qué puedes ganar?" de la portada. Presenta las 3 insignias
// especiales con sus avatares (Thot enseña, Themis reta, Pax premia).
// Marca FUNDIPRODE (verde/dorado); sin HUD azul.
const especiales: {
  Icono: LucideIcon;
  nombre: string;
  meta: string;
  avatar: string;
  avatarNombre: string;
}[] = [
  {
    Icono: BookOpen,
    nombre: "Guardián de MOOCs",
    meta: "Completa los 5 cursos",
    avatar: `${IMG}/Thot.png`,
    avatarNombre: "Thot",
  },
  {
    Icono: Gamepad2,
    nombre: "Guardián de Juegos",
    meta: "Completa los 3 juegos",
    avatar: `${IMG}/Themis.png`,
    avatarNombre: "Themis",
  },
  {
    Icono: Star,
    nombre: "Guardián Elite",
    meta: "Domina toda la plataforma",
    avatar: `${IMG}/Pax.png`,
    avatarNombre: "Pax",
  },
];

const iconosPequenos: LucideIcon[] = [Shield, Scale, Leaf, Baby, Monitor];

export default function SeccionInsignias() {
  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado */}
        <div className="mb-12 text-center">
          <h2 className="font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            ¿Qué puedes ganar?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-body)] text-base leading-relaxed text-gray-600">
            Completa los módulos y colecciona tus insignias de Guardián de
            Derechos.
          </p>
        </div>

        {/* 3 insignias especiales con avatares */}
        <div className="grid gap-6 md:grid-cols-3">
          {especiales.map(({ Icono, nombre, meta, avatar, avatarNombre }) => (
            <div
              key={nombre}
              className="flex flex-col items-center rounded-3xl border border-gray-100 bg-gradient-to-b from-emerald-50/50 to-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Avatar presentando la insignia */}
              <div className="relative mb-2 h-28 w-28">
                <Image
                  src={avatar}
                  alt={avatarNombre}
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>

              {/* Insignia (dorada) */}
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#C99A3A] to-[#b3892f] text-white shadow-[0_0_22px_rgba(201,154,58,0.45)]">
                <Icono className="h-8 w-8" aria-hidden="true" />
              </span>

              <h3 className="mt-4 font-[family-name:var(--font-title)] text-lg font-bold text-gray-900">
                {nombre}
              </h3>
              <p className="mt-1 font-[family-name:var(--font-body)] text-sm text-gray-600">
                {meta}
              </p>
            </div>
          ))}
        </div>

        {/* Franja: 40 insignias de nivel */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-2">
            {iconosPequenos.map((Icono, i) => (
              <span
                key={i}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4D8F6B]/10 text-[#4D8F6B]"
              >
                <Icono className="h-4 w-4" aria-hidden="true" />
              </span>
            ))}
          </div>
          <p className="font-[family-name:var(--font-body)] text-sm font-semibold text-gray-700">
            Más <span className="text-[#C99A3A]">40 insignias de nivel</span> para
            coleccionar
          </p>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/sign-up"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4D8F6B] px-8 py-3 font-[family-name:var(--font-title)] font-semibold text-white shadow-md transition-all hover:brightness-110 hover:scale-105 active:scale-95"
          >
            Empieza a ganar insignias
          </Link>
        </div>
      </div>
    </section>
  );
}
