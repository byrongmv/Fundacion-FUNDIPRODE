import Link from "next/link";
import Image from "next/image";
import VideoProyecto from "@/app/components/VideoProyecto";
import ImpactoProposito from "@/app/components/ImpactoProposito";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const ejes = [
  {
    icono: "💼",
    titulo: "Emprendimiento",
    descripcion: "Herramientas jurídicas y administrativas para formalizar y proteger tu emprendimiento desde el inicio.",
  },
  {
    icono: "⚖️",
    titulo: "Derechos Laborales",
    descripcion: "Conoce tus derechos como trabajador o empleador: contratos, beneficios, despido intempestivo y más.",
  },
  {
    icono: "🕊️",
    titulo: "Cultura de Paz",
    descripcion: "Técnicas de resolución de conflictos, mediación comunitaria y convivencia para un ambiente laboral sano.",
  },
  {
    icono: "🌐",
    titulo: "Economía 360°",
    descripcion: "Visión integral del ecosistema económico-legal ecuatoriano para decisiones informadas y sostenibles.",
  },
];

export default function MuevEmprendePage() {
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
                  src={`${IMG}/Logo%20Proyecto%20Mueve.jpeg`}
                  alt="Mueve y Emprende 360°"
                  fill
                  sizes="112px"
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
            <div>
              <p className="text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-1">Proyecto</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight">Mueve y Emprende 360°</h1>
              <p className="text-emerald-100 text-lg font-medium mb-2">
                Emprende con derechos. Crece con propósito.
              </p>
              <p className="text-emerald-200 text-sm leading-relaxed max-w-xl">
                Capacitación jurídica y empresarial para emprendedores ecuatorianos.
                Te acompañamos en cada etapa de tu proyecto: desde la formalización
                legal hasta la resolución de conflictos laborales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO DEL PROYECTO ===== */}
      <VideoProyecto
        proyecto="Mueve y Emprende 360°"
        videoUrl="https://www.youtube.com/embed/MZI_hgbiI3g"
      />

      {/* ===== EJES ===== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center tracking-tight">Ejes del Programa</h2>
          <p className="text-gray-600 text-sm text-center mb-10 max-w-xl mx-auto leading-relaxed">
            Un enfoque de 360° que integra lo jurídico, lo empresarial y lo humano.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {ejes.map((eje) => (
              <div key={eje.titulo} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:border-emerald-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="text-4xl mb-4">{eje.icono}</div>
                <h3 className="font-bold text-gray-900 mb-2">{eje.titulo}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{eje.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ASESORÍA ===== */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-amber-50 to-amber-100/60 border border-amber-200 rounded-3xl p-10 text-center shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">Agenda una Asesoría</h2>
            <p className="text-gray-600 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
              Nuestro equipo de abogados y asesores empresariales está listo para
              acompañarte. Reserva una cita gratuita de orientación.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
              <Link
                href="/agenda?proyecto=mueve-emprende"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                📅 Agendar Consulta
              </Link>
              <a
                href="https://wa.me/593995158295?text=Hola%20FUNDIPRODE%2C%20quiero%20agendar%20una%20asesor%C3%ADa%20de%20Mueve%20y%20Emprende"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-200 shadow-md hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              <a
                href="mailto:fundiprode@outlook.com"
                className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold px-8 py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                ✉️ Correo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== IMPACTO Y PROPÓSITO ===== */}
      <ImpactoProposito
        proyecto="FUNDIPRODE Emprende"
        icono="Rocket"
        acento="dorado"
        beneficia="Emprendimientos y proyectos sociales de Cuenca con potencial económico, y las comunidades donde operan, que merecen un desarrollo que respete el derecho a un ambiente sano, la seguridad y la vida digna."
        impacta="Acompaña a los emprendimientos para que crezcan de forma sostenible y legal, integrando el enfoque de derechos desde el diseño del proyecto junto al aliado técnico Impacto Verde Corporativo, reduciendo riesgos y aumentando su legitimidad social."
        contexto={{
          texto:
            "En Cuenca existe un ecosistema emprendedor activo, pero con brechas en el cumplimiento de obligaciones en materia de derechos humanos y ambientales. Muchas iniciativas prometedoras desconocen estas obligaciones, lo que limita su sostenibilidad y aceptación social.",
        }}
        odsPrincipales={[
          "ODS 8 · Trabajo Decente y Crecimiento Económico",
          "ODS 12 · Producción y Consumo Responsables",
          "ODS 16 · Paz, Justicia e Instituciones Sólidas",
        ]}
        odsTransversales={[
          "ODS 11 · Comunidades Sostenibles",
          "ODS 13 · Acción por el Clima",
          "ODS 17 · Alianzas",
        ]}
        cta="Acompañamos tu proyecto con derechos y sostenibilidad"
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
