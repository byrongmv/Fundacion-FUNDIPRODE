import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { obtenerArticulo } from "@/lib/blog";

export const dynamic = "force-dynamic";

function formatearFecha(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return d && m && y ? `${d}/${m}/${y}` : iso;
}

export default async function ArticuloPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articulo = await obtenerArticulo(slug);

  // Los usuarios normales solo ven artículos publicados.
  if (!articulo || !articulo.publicado) {
    notFound();
  }

  return (
    <div className="min-h-dvh bg-white px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-sm font-medium text-[#0089FE] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al blog
        </Link>

        {/* Header del artículo */}
        <header className="mt-6">
          <span className="inline-block rounded-full bg-[#4D8F6B]/10 px-3 py-1 font-[family-name:var(--font-body)] text-xs font-semibold text-[#4D8F6B]">
            {articulo.categoria}
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-title)] text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            {articulo.title}
          </h1>
          <p className="mt-2 font-[family-name:var(--font-body)] text-sm text-gray-500">
            Por {articulo.autor} · {formatearFecha(articulo.date)}
          </p>
          {articulo.imagen && (
            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-emerald-50">
              <Image
                src={articulo.imagen}
                alt={articulo.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain p-6"
                priority
              />
            </div>
          )}
        </header>

        {/* Contenido Markdown renderizado */}
        <article
          className="mt-8 font-[family-name:var(--font-body)] text-gray-700 [&_a]:text-[#0089FE] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#4D8F6B] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-[family-name:var(--font-title)] [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_li]:mb-1 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-gray-900 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: articulo.html }}
        />
      </div>
    </div>
  );
}
