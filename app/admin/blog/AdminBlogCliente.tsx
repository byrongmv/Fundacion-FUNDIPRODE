"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Eye,
  EyeOff,
  ArrowLeft,
  FileText,
} from "lucide-react";
import type { Articulo } from "@/lib/blog";

type Borrador = {
  slug?: string; // si existe, es edición (PUT); si no, nuevo (POST)
  title: string;
  categoria: string;
  resumen: string;
  contenido: string;
  publicado: boolean;
};

const VACIO: Borrador = {
  title: "",
  categoria: "Novedades",
  resumen: "",
  contenido: "",
  publicado: false,
};

export default function AdminBlogCliente({
  articulosIniciales,
}: {
  articulosIniciales: Articulo[];
}) {
  const router = useRouter();
  const [vista, setVista] = useState<"lista" | "form">("lista");
  const [form, setForm] = useState<Borrador>(VACIO);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function nuevo() {
    setForm(VACIO);
    setError(null);
    setVista("form");
  }

  function editar(a: Articulo) {
    setForm({
      slug: a.slug,
      title: a.title,
      categoria: a.categoria,
      resumen: a.resumen,
      contenido: a.contenido,
      publicado: a.publicado,
    });
    setError(null);
    setVista("form");
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.title.trim()) {
      setError("El título es obligatorio.");
      return;
    }
    setGuardando(true);
    try {
      const res = await fetch("/api/admin/blog", {
        method: form.slug ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        setError(
          res.status === 403
            ? "No tienes permisos."
            : "No se pudo guardar el artículo.",
        );
        setGuardando(false);
        return;
      }
      setGuardando(false);
      setVista("lista");
      router.refresh(); // recarga la lista desde el servidor
    } catch {
      setError("Error de conexión.");
      setGuardando(false);
    }
  }

  async function alternarPublicado(a: Articulo) {
    try {
      const res = await fetch("/api/admin/blog", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: a.slug, publicado: !a.publicado }),
      });
      if (res.ok) router.refresh();
    } catch {
      /* silencioso */
    }
  }

  const inputCls =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-[family-name:var(--font-body)] text-sm text-gray-900 outline-none focus:border-[#4D8F6B] focus:ring-2 focus:ring-[#4D8F6B]/20";

  return (
    <div className="min-h-dvh bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 font-[family-name:var(--font-title)] text-2xl font-bold text-gray-900">
          Administración del Blog
        </h1>

        {vista === "lista" ? (
          <>
            <button
              onClick={nuevo}
              className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4D8F6B] px-5 py-2.5 font-[family-name:var(--font-title)] text-sm font-semibold text-white shadow-md transition-all hover:brightness-110"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Nuevo artículo
            </button>

            <div className="space-y-3">
              {articulosIniciales.length === 0 && (
                <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">
                  No hay artículos todavía.
                </p>
              )}
              {articulosIniciales.map((a) => (
                <div
                  key={a.slug}
                  className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                    <div>
                      <p className="font-[family-name:var(--font-title)] text-sm font-bold text-gray-900">
                        {a.title}
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                          a.publicado
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {a.publicado ? "Publicado" : "Borrador"}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 gap-2">
                    <button
                      onClick={() => editar(a)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Editar
                    </button>
                    <button
                      onClick={() => alternarPublicado(a)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      {a.publicado ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Despublicar
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Publicar
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={guardar} className="space-y-4">
            <button
              type="button"
              onClick={() => setVista("lista")}
              className="inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-sm font-medium text-[#0089FE] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver a la lista
            </button>

            <h2 className="font-[family-name:var(--font-title)] text-lg font-bold text-gray-900">
              {form.slug ? "Editar artículo" : "Nuevo artículo"}
            </h2>

            <div>
              <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
                Título *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
                required
              />
              {form.slug && (
                <p className="mt-1 font-[family-name:var(--font-body)] text-xs text-gray-400">
                  Editando: <code>{form.slug}.md</code>
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
                Categoría
              </label>
              <input
                type="text"
                value={form.categoria}
                onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                className={inputCls}
              />
            </div>

            <div>
              <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
                Resumen
              </label>
              <input
                type="text"
                value={form.resumen}
                onChange={(e) => setForm({ ...form, resumen: e.target.value })}
                className={inputCls}
              />
            </div>

            <div>
              <label className="mb-1 block font-[family-name:var(--font-body)] text-sm font-medium text-gray-700">
                Contenido (Markdown)
              </label>
              <textarea
                rows={12}
                value={form.contenido}
                onChange={(e) => setForm({ ...form, contenido: e.target.value })}
                className={`${inputCls} resize-y font-mono`}
              />
            </div>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.publicado}
                onChange={(e) =>
                  setForm({ ...form, publicado: e.target.checked })
                }
                className="h-5 w-5 accent-[#4D8F6B]"
              />
              <span className="font-[family-name:var(--font-body)] text-sm text-gray-700">
                Publicar (visible para todos)
              </span>
            </label>

            {error && (
              <p role="alert" className="font-[family-name:var(--font-body)] text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={guardando}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#C99A3A] px-6 py-3 font-[family-name:var(--font-title)] font-semibold text-[#143626] shadow-md transition-all hover:brightness-110 disabled:opacity-50"
            >
              {guardando ? "Guardando…" : "Guardar artículo"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
