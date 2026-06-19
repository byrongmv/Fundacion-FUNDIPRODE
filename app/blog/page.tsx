import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { listarPublicados } from "@/lib/blog";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

export const metadata = {
  title: "Blog — FUNDIPRODE",
};
export const dynamic = "force-dynamic";

function formatearFecha(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return d && m && y ? `${d}/${m}/${y}` : iso;
}

export default async function BlogPage() {
  const articulos = await listarPublicados();

  return (
    <div className="min-h-dvh bg-white px-4 py-16">
      <div className="relative mx-auto max-w-6xl">
        {/* Thot (aprendizaje) con bocadillo — esquina superior derecha */}
        <div className="absolute right-0 top-0 z-10 hidden items-center gap-2 sm:flex">
          <span className="relative rounded-xl bg-[#4D8F6B] px-3 py-1.5 text-xs font-semibold text-white shadow-md after:absolute after:right-[-6px] after:top-1/2 after:-translate-y-1/2 after:border-y-[6px] after:border-l-[6px] after:border-y-transparent after:border-l-[#4D8F6B] after:content-['']">
            ¡Nuevas novedades!
          </span>
          <Image
            src={`${IMG}/Thot.png`}
            alt="Thot"
            width={56}
            height={56}
            className="h-14 w-auto avatar-float"
          />
        </div>

        <header className="mb-12 text-center">
          <h1 className="font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Blog y Novedades
          </h1>
          <p className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-body)] text-gray-600">
            Artículos, noticias y recursos para conocer y defender tus derechos.
          </p>
        </header>

        {articulos.length === 0 ? (
          <p className="text-center font-[family-name:var(--font-body)] text-gray-500">
            Aún no hay artículos publicados.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {articulos.map((a) => (
              <article
                key={a.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-video w-full bg-emerald-50">
                  {a.imagen && (
                    <Image
                      src={a.imagen}
                      alt={a.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-4"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 inline-block w-fit rounded-full bg-[#4D8F6B]/10 px-3 py-1 font-[family-name:var(--font-body)] text-xs font-semibold text-[#4D8F6B]">
                    {a.categoria}
                  </span>
                  <h2 className="font-[family-name:var(--font-title)] text-lg font-bold text-gray-900">
                    {a.title}
                  </h2>
                  <p className="mt-2 flex-1 font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-600">
                    {a.resumen}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-body)] text-xs text-gray-400">
                      {formatearFecha(a.date)}
                    </span>
                    <Link
                      href={`/blog/${a.slug}`}
                      className="inline-flex items-center gap-1 font-[family-name:var(--font-title)] text-sm font-semibold text-[#0089FE] hover:underline"
                    >
                      Leer más
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
