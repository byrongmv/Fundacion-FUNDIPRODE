import { Play } from "lucide-react";

// Espacio de video reutilizable para las páginas de proyecto.
// - Sin videoUrl: placeholder 16:9 con borde punteado verde y "Video de [X] — próximamente".
// - Con videoUrl: iframe 16:9 (YouTube/Vimeo) con bordes redondeados.
export default function VideoProyecto({
  proyecto,
  videoUrl,
}: {
  proyecto: string;
  videoUrl?: string;
}) {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {videoUrl ? (
          <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-md">
            <iframe
              src={videoUrl}
              title={`Video de ${proyecto}`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#4D8F6B] bg-emerald-50/50 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4D8F6B] text-white shadow">
              <Play className="h-7 w-7" aria-hidden="true" />
            </span>
            <span className="font-[family-name:var(--font-body)] text-sm font-medium text-[#4D8F6B]">
              Video de {proyecto} — próximamente
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
