import Link from "next/link";
import Image from "next/image";
import VideoProyecto from "@/app/components/VideoProyecto";
import ImpactoProposito from "@/app/components/ImpactoProposito";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

export default function CentroMediacionPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ===== HERO ===== */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-800 to-emerald-950 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-5xl mx-auto">
          <Link href="/#proyectos" className="text-emerald-300 hover:text-white text-sm transition-colors mb-6 inline-flex items-center gap-1 group">
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span> Todos los proyectos
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-8 mt-2">
            <div className="flex-shrink-0">
              <div className="relative h-28 w-28 bg-white rounded-2xl shadow-xl overflow-hidden ring-2 ring-white/20">
                <Image
                  src={`${IMG}/Logo%20Proyecto%20Centro%20de%20Mediacion%20FUNDIPRODE.jpeg`}
                  alt="Centro de Mediación"
                  fill
                  sizes="112px"
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
                🚧 Próximamente
              </div>
              <p className="text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-1">Proyecto</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight">Centro de Mediación</h1>
              <p className="text-emerald-100 text-lg font-medium mb-2">
                Resolvemos conflictos. Construimos paz.
              </p>
              <p className="text-emerald-200 text-sm leading-relaxed max-w-xl">
                El Centro de Mediación FUNDIPRODE ofrece resolución alternativa de conflictos
                con enfoque comunitario, amparado en el Art. 190 de la Constitución de la
                República del Ecuador.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO DEL PROYECTO ===== */}
      <VideoProyecto
        proyecto="Centro de Mediación"
        videoUrl="https://www.youtube.com/embed/0nzPR2313yU"
      />

      {/* ===== ESTADO ===== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl border border-amber-200 shadow-md p-10 text-center">
            <div className="text-5xl mb-5">⚖️</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">En proceso de habilitación</h2>
            <p className="text-gray-600 text-sm max-w-lg mx-auto mb-5 leading-relaxed">
              El Centro de Mediación FUNDIPRODE está completando su registro ante el
              <strong className="text-gray-700"> Consejo de la Judicatura</strong>, de conformidad
              con lo establecido en el <strong className="text-gray-700">Art. 190 de la Constitución</strong>
              {" "}de la República del Ecuador y la Ley de Arbitraje y Mediación.
            </p>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-4 py-2 rounded-full">
              🕐 Registro en trámite — Consejo de la Judicatura
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUÉ ES MEDIACIÓN ===== */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center tracking-tight">¿Qué es la Mediación?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-100 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-gray-900 mb-2">Voluntaria</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Las partes participan libremente y llegan a acuerdos por mutua conveniencia, sin imposición judicial.
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-100 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="font-bold text-gray-900 mb-2">Ágil y Económica</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Resuelve conflictos en días o semanas, a un costo mucho menor que un proceso judicial tradicional.
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-100 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="text-4xl mb-4">📜</div>
              <h3 className="font-bold text-gray-900 mb-2">Vinculante</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                El acta de mediación tiene fuerza de sentencia ejecutoriada y cosa juzgada. Art. 190 CRE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="py-10 px-4 bg-emerald-50 border-t border-emerald-100">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-emerald-900 font-medium text-sm">
            ¿Quieres saber cuándo estará disponible el centro?
          </p>
          <a
            href="mailto:fundiprode@outlook.com"
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
          >
            ✉️ Notificarme
          </a>
        </div>
      </section>

      {/* ===== IMPACTO Y PROPÓSITO ===== */}
      <ImpactoProposito
        proyecto="Centro de Mediación FUNDIPRODE"
        icono="Handshake"
        acento="verde"
        beneficia="Familias, vecinos, comunidades, trabajadores y organizaciones de Cuenca que enfrentan conflictos y buscan resolverlos de forma rápida, justa y pacífica, sin un largo proceso judicial."
        impacta="Acerca la justicia a las personas mediante el diálogo y la mediación, descongestiona los juzgados y fortalece una cultura de paz donde los conflictos se resuelven con acuerdos, no con confrontación."
        contexto={{
          dato: "650.000+",
          texto:
            "causas represadas existen en Ecuador. Miles de procesos que podrían resolverse por vías de diálogo esperan años en los archivos judiciales.",
          fuente: "Primicias / Consejo de la Judicatura",
        }}
        odsPrincipales={[
          "ODS 16 · Paz, Justicia e Instituciones Sólidas",
          "ODS 10 · Reducción de las Desigualdades",
          "ODS 11 · Comunidades Sostenibles",
        ]}
        odsTransversales={["ODS 5 · Igualdad de Género", "ODS 17 · Alianzas"]}
        cta="Conoce cómo la mediación puede ayudarte"
        ctaHref="/contacto"
      />

      {/* Pie informativo legal */}
      <div className="py-6 px-4 text-center">
        <p className="text-xs text-gray-400">
          El contenido de esta página es informativo y no constituye asesoría legal.
        </p>
      </div>
    </div>
  );
}
