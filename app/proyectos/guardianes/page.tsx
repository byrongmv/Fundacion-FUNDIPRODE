import Link from "next/link";
import Image from "next/image";
import VideoProyecto from "@/app/components/VideoProyecto";
import ImpactoProposito from "@/app/components/ImpactoProposito";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

export default function GuardianesPage() {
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
                  src={`${IMG}/Logo%20Proyecto%20Guardianes.jpeg`}
                  alt="Guardianes"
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
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight">Guardianes</h1>
              <p className="text-emerald-100 text-lg font-medium mb-2">
                Una red de defensores de derechos en todo el territorio.
              </p>
              <p className="text-emerald-200 text-sm leading-relaxed max-w-xl">
                Guardianes forma y articula una red de ciudadanos comprometidos con la
                defensa de derechos humanos en zonas rurales y periurbanas del Ecuador,
                donde el acceso a la justicia es más escaso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO DEL PROYECTO ===== */}
      <VideoProyecto
        proyecto="Guardianes"
        videoUrl="https://www.youtube.com/embed/aiVRlzM84E8"
      />

      {/* ===== VISIÓN ===== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center tracking-tight">¿Qué será Guardianes?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-bold text-gray-900 mb-2">Formación</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Capacitación intensiva en derechos humanos, técnicas de denuncia y
                activismo jurídico responsable.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="font-bold text-gray-900 mb-2">Presencia Territorial</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Una red de Guardianes activos en comunidades rurales y periurbanas,
                listos para orientar e intervenir.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="font-bold text-gray-900 mb-2">Articulación</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Conexión con instituciones, abogados y organismos para dar respuesta
                efectiva a cada vulneración detectada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ESTADO ===== */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl border border-amber-200 shadow-md p-10 text-center">
            <div className="text-5xl mb-5">🛡️</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">Próximamente</h2>
            <p className="text-gray-600 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
              Estamos diseñando el programa de formación y construyendo la infraestructura
              de la red. Pronto podrás postularte para ser Guardián de Derechos en tu comunidad.
            </p>
            <a
              href="mailto:fundiprode@outlook.com"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95 text-sm"
            >
              Quiero ser Guardián — Notificarme
            </a>
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="py-10 px-4 bg-emerald-50 border-t border-emerald-100">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-emerald-900 font-medium text-sm">
            ¿Quieres defender derechos en tu comunidad?
          </p>
          <a
            href="mailto:fundiprode@outlook.com"
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
          >
            ✉️ Escribir a FUNDIPRODE
          </a>
        </div>
      </section>

      {/* ===== IMPACTO Y PROPÓSITO ===== */}
      <ImpactoProposito
        proyecto="Guardianes — Gestión Responsable Comunitaria"
        icono="ShieldCheck"
        acento="dorado"
        beneficia="Habitantes de las zonas urbanas de Cuenca, colectivos, instituciones y empresas que quieren participar activamente en el cuidado de su ciudad: su seguridad, su ambiente y su convivencia."
        impacta="Transforma la actitud ciudadana pasiva en acción organizada, creando una red de guardianes urbanos conectada mediante una app y un chatbot, que articula a la ciudadanía con instituciones como ETAPA EP, EMAC EP, la Guardia Ciudadana y Bomberos."
        contexto={{
          texto:
            "Ecuador atraviesa una crisis de confianza institucional: según Ipsos Ecuador, los ciudadanos declaran abiertamente su desconfianza en las instituciones públicas, indistintamente de la edad y del nivel socioeconómico. Recuperar la corresponsabilidad ciudadana es clave para fortalecer el tejido social.",
          fuente: "Ipsos Ecuador",
        }}
        odsPrincipales={[
          "ODS 11 · Ciudades y Comunidades Sostenibles",
          "ODS 16 · Paz, Justicia e Instituciones Sólidas",
          "ODS 17 · Alianzas para lograr los Objetivos",
        ]}
        odsTransversales={[
          "ODS 3 · Salud y Bienestar",
          "ODS 13 · Acción por el Clima",
        ]}
        cta="Conviértete en un Guardián de tu comunidad"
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
