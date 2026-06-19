import Link from "next/link";
import Image from "next/image";
import VideoProyecto from "@/app/components/VideoProyecto";
import ImpactoProposito from "@/app/components/ImpactoProposito";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const servicios = [
  {
    icono: "📱",
    titulo: "Orientación Legal Digital",
    descripcion: "Asesoría jurídica básica a través de canales digitales para personas en zonas sin acceso a abogados.",
  },
  {
    icono: "🗺️",
    titulo: "Mapeo de Vulnerabilidades",
    descripcion: "Identificamos comunidades y grupos en situación de exclusión para priorizar la intervención.",
  },
  {
    icono: "🤝",
    titulo: "Articulación Institucional",
    descripcion: "Conectamos a las personas con instituciones del Estado, ONGs y organismos de derechos humanos.",
  },
  {
    icono: "📚",
    titulo: "Alfabetización Digital",
    descripcion: "Capacitamos en el uso de herramientas digitales para el acceso a servicios de justicia en línea.",
  },
];

export default function YanapayDigitalPage() {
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
                  src={`${IMG}/Logo%20Proyecto%20Yanapay%20Digital.jpeg`}
                  alt="Yanapay Digital"
                  fill
                  sizes="112px"
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
            <div>
              <p className="text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-1">Proyecto</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight">Yanapay Digital</h1>
              <p className="text-emerald-100 text-lg font-medium mb-2">
                Tecnología al servicio de la justicia y la equidad.
              </p>
              <p className="text-emerald-200 text-sm leading-relaxed max-w-xl">
                <em>Yanapay</em> significa "ayudar" en kichwa. Este proyecto acerca la justicia
                a comunidades vulnerables mediante herramientas digitales, orientación legal
                y conexión con redes de apoyo institucional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO DEL PROYECTO ===== */}
      <VideoProyecto
        proyecto="Yanapay Digital"
        videoUrl="https://www.youtube.com/embed/-dc7qzk-JlQ"
      />

      {/* ===== SERVICIOS ===== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center tracking-tight">Servicios del Programa</h2>
          <p className="text-gray-600 text-sm text-center mb-10 max-w-xl mx-auto leading-relaxed">
            Cuatro líneas de acción para cerrar la brecha digital y de acceso a la justicia.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {servicios.map((s) => (
              <div key={s.titulo} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:border-emerald-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="text-4xl mb-4">{s.icono}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.titulo}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMPACTO ===== */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/60 border border-emerald-200 rounded-3xl p-10 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-5 text-center tracking-tight">
              Nuestro compromiso con la equidad digital
            </h2>
            <blockquote className="border-l-4 border-emerald-600 pl-5 text-gray-700 text-sm leading-relaxed italic">
              "La justicia no puede ser un privilegio de quienes tienen acceso a internet
              o a un abogado. Yanapay Digital es nuestra respuesta a esa brecha."
            </blockquote>
            <p className="text-emerald-700 font-semibold text-sm mt-3">
              — Equipo FUNDIPRODE
            </p>
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="py-10 px-4 bg-emerald-50 border-t border-emerald-100">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-emerald-900 font-medium text-sm">
            ¿Necesitas orientación o quieres colaborar con el proyecto?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/agenda?proyecto=yanapay-digital"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
            >
              📅 Agendar Consulta
            </Link>
            <a
              href="mailto:fundiprode@outlook.com"
              className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            >
              ✉️ Contactar
            </a>
          </div>
        </div>
      </section>

      {/* ===== IMPACTO Y PROPÓSITO ===== */}
      <ImpactoProposito
        proyecto="Yanapay Digital"
        icono="Languages"
        acento="verde"
        beneficia="Comunidades amazónicas y rurales del Azuay y el oriente ecuatoriano, portadoras de saberes ancestrales sobre medicina tradicional, agricultura sostenible, gastronomía y cosmovisión, en riesgo de perderse."
        impacta="Crea una plataforma intercultural donde las comunidades registran, enseñan y comparten sus saberes con herramientas digitales accesibles, defendiendo el derecho a la identidad cultural y convirtiendo el conocimiento ancestral en motor de vida digna."
        contexto={{
          dato: "14",
          texto:
            "lenguas indígenas existen en Ecuador y todas enfrentan algún grado de amenaza. Según la ONU, cada dos semanas desaparece una lengua en el mundo, llevándose un patrimonio cultural irremplazable; dos lenguas ecuatorianas ya se extinguieron.",
          fuente:
            "Instituto de Idiomas, Ciencias y Saberes Ancestrales — IICSA / UNESCO",
        }}
        odsPrincipales={[
          "ODS 4 · Educación de Calidad",
          "ODS 10 · Reducción de las Desigualdades",
          "ODS 11 · Comunidades Sostenibles",
        ]}
        odsTransversales={[
          "ODS 13 · Acción por el Clima",
          "ODS 15 · Vida de Ecosistemas Terrestres",
          "ODS 17 · Alianzas",
        ]}
        cta="Ayúdanos a preservar la memoria viva de nuestros pueblos"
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
