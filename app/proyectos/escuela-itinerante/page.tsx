import Link from "next/link";
import Image from "next/image";
import VideoProyecto from "@/app/components/VideoProyecto";
import ImpactoProposito from "@/app/components/ImpactoProposito";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const fases = [
  {
    numero: 1,
    nombre: "Diagnóstico Comunitario",
    descripcion: "Identificamos las necesidades jurídicas específicas de cada comunidad antes de diseñar el programa formativo.",
  },
  {
    numero: 2,
    nombre: "Talleres Presenciales",
    descripcion: "Jornadas de formación en derechos ciudadanos, constitucionales y procesales, adaptadas al contexto local.",
  },
  {
    numero: 3,
    nombre: "Cuadernos de Trabajo",
    descripcion: "Material impreso desarrollado por FUNDIPRODE para reforzar los aprendizajes fuera del aula.",
  },
  {
    numero: 4,
    nombre: "Seguimiento y Evaluación",
    descripcion: "Medición del impacto y acompañamiento a los participantes en la aplicación práctica de sus derechos.",
  },
];

export default function EscuelaItinerantePage() {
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
                  src={`${IMG}/Logo%20Proyecto%20Escuela%20Itinerante%20de%20Derechos.jpeg`}
                  alt="Escuela Itinerante"
                  fill
                  sizes="112px"
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
            <div>
              <p className="text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-1">Proyecto</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight">Escuela Itinerante</h1>
              <p className="text-emerald-100 text-lg font-medium mb-2">
                El aula va donde la comunidad lo necesita.
              </p>
              <p className="text-emerald-200 text-sm leading-relaxed max-w-xl">
                Llevamos formación jurídica presencial a comunidades rurales y periurbanas
                del Ecuador. Talleres, cuadernos de trabajo y acompañamiento real para
                que cada persona conozca y ejerza sus derechos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO DEL PROYECTO ===== */}
      <VideoProyecto
        proyecto="Escuela Itinerante"
        videoUrl="https://www.youtube.com/embed/RlTKMcPK9y8"
      />

      {/* ===== METODOLOGÍA ===== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center tracking-tight">Metodología</h2>
          <p className="text-gray-600 text-sm text-center mb-10 max-w-xl mx-auto leading-relaxed">
            Un proceso de cuatro fases diseñado para garantizar impacto real y duradero
            en cada comunidad que visitamos.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {fases.map((fase) => (
              <div key={fase.numero} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:border-emerald-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {fase.numero}
                  </span>
                  <h3 className="font-bold text-gray-900">{fase.nombre}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{fase.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CUADERNOS CTA ===== */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/60 border border-emerald-200 rounded-3xl p-10 text-center shadow-sm">
            <div className="text-5xl mb-5">📓</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">Cuadernos de Trabajo</h2>
            <p className="text-gray-600 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
              Material pedagógico exclusivo desarrollado por FUNDIPRODE para reforzar
              el aprendizaje fuera del aula.
            </p>
            <Link
              href="/proyectos/escuela-itinerante/workbooks"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95 inline-block"
            >
              Ver cuadernos de trabajo →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="py-10 px-4 bg-emerald-50 border-t border-emerald-100">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-emerald-900 font-medium text-sm">
            ¿Tu comunidad necesita este programa?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/agenda?proyecto=escuela-itinerante"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
            >
              📅 Agendar Consulta
            </Link>
            <a
              href="mailto:fundiprode@outlook.com"
              className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            >
              ✉️ Solicitar taller
            </a>
          </div>
        </div>
      </section>

      {/* ===== IMPACTO Y PROPÓSITO ===== */}
      <ImpactoProposito
        proyecto="Escuela Itinerante de Derechos"
        icono="Users"
        acento="verde"
        beneficia="Comunidades rurales del cantón Cuenca —niñez, jóvenes, mujeres y personas adultas mayores— que tienen menos acceso a formación jurídica y a los mecanismos de protección de derechos."
        impacta="Lleva la educación en derechos directamente a las comunidades, formando promotores locales que se quedan como multiplicadores del conocimiento, previniendo conflictos y fortaleciendo el acceso a la justicia desde el territorio."
        contexto={{
          dato: "70%",
          texto:
            "de los abogados considera que el principal obstáculo en sus consultorías es tener que explicar a las personas cómo se les está afectando. La carencia de cultura jurídica es un factor determinante que dificulta prevenir conflictos.",
          fuente:
            "diagnósticos de campo y encuestas a profesionales del derecho",
        }}
        odsPrincipales={[
          "ODS 4 · Educación de Calidad",
          "ODS 16 · Paz, Justicia e Instituciones Sólidas",
          "ODS 10 · Reducción de las Desigualdades",
        ]}
        odsTransversales={[
          "ODS 5 · Igualdad de Género",
          "ODS 11 · Comunidades Sostenibles",
          "ODS 17 · Alianzas",
        ]}
        cta="Súmate como aliado o voluntario"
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
