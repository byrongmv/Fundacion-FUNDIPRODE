import Link from "next/link";
import Image from "next/image";
import h from "./destacadoHud.module.css";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

const proyectos = [
  {
    nombre: "Derechos en Línea (MOOCs)",
    imagen: `${IMG}/Logo%20proyecto%20derechos%20en%20linea.jpeg`,
    descripcion: "Cursos online interactivos sobre derechos ciudadanos.",
    href: "/proyectos/derechos-en-linea",
    proximo: false,
  },
  {
    nombre: "Escuela Itinerante",
    imagen: `${IMG}/Logo%20Proyecto%20Escuela%20Itinerante%20de%20Derechos.jpeg`,
    descripcion: "Formación jurídica presencial en comunidades rurales.",
    href: "/proyectos/escuela-itinerante",
    proximo: false,
  },
  {
    nombre: "Mueve y Emprende 360°",
    imagen: `${IMG}/Logo%20Proyecto%20Mueve.jpeg`,
    descripcion: "Emprendimiento, derechos laborales y cultura de paz.",
    href: "/proyectos/mueve-emprende",
    proximo: false,
  },
  {
    nombre: "Yanapay Digital",
    imagen: `${IMG}/Logo%20Proyecto%20Yanapay%20Digital.jpeg`,
    descripcion: "Apoyo digital y acceso a justicia para comunidades vulnerables.",
    href: "/proyectos/yanapay-digital",
    proximo: false,
  },
  {
    nombre: "Centro de Mediación",
    imagen: `${IMG}/Logo%20Proyecto%20Centro%20de%20Mediacion%20FUNDIPRODE.jpeg`,
    descripcion: "Resolución alternativa de conflictos con enfoque comunitario.",
    href: "/proyectos/centro-mediacion",
    proximo: true,
  },
  {
    nombre: "Guardianes",
    imagen: `${IMG}/Logo%20Proyecto%20Guardianes.jpeg`,
    descripcion: "Red de defensa de derechos en zonas rurales y periurbanas.",
    href: "/proyectos/guardianes",
    proximo: true,
  },
];

export default function HomePage() {
  return (
    <div className="font-sans">
      {/* ===================================================
          HERO
      =================================================== */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-800 to-emerald-950 text-white py-32 px-4 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-900/30 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-7xl font-extrabold mb-4 tracking-tight drop-shadow-lg">
            FUNDIPRODE
          </h1>

          <div className="flex justify-center mb-6">
            <Image
              src="/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png"
              alt="Logo FUNDIPRODE"
              width={120}
              height={120}
              className="rounded-full shadow-2xl ring-4 ring-white/20"
              priority
            />
          </div>

          <p className="text-emerald-300 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-8">
            Fundación de Difusión y Promulgación de Derechos
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold mb-5 text-white leading-snug">
            Aprende tus Derechos.&nbsp;Online.&nbsp;Interactivo.
          </h2>

          <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            Sabes que tienes derechos, pero ¿sabes cómo aplicarlos? Esta brecha
            frena la consolidación de una verdadera cultura de respeto.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/sign-in"
              className="bg-white text-emerald-800 hover:bg-emerald-50 font-semibold px-8 py-4 rounded-full text-lg transition-all duration-200 shadow-lg hover:scale-105 active:scale-95"
            >
              Acceso Gratuito
            </Link>
            <Link
              href="/pago"
              className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-200 shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Acceso Premium ★
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================
          PLATAFORMA
      =================================================== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4 tracking-tight">
            Innovación para el Aprendizaje
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto text-base leading-relaxed">
            La plataforma{" "}
            <span className="font-semibold text-emerald-700">
              Derechos en Línea
            </span>{" "}
            combina tecnología, pedagogía y gamificación para hacer accesible el
            aprendizaje jurídico.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="text-5xl mb-5">🎮</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Interactividad y Gamificación
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ejercicios prácticos, retos y recompensas que hacen el estudio
                del derecho dinámico y entretenido.
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="text-5xl mb-5">🌐</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Accesibilidad Total
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Desde cualquier dispositivo, en cualquier lugar. Pensado para
                personas con y sin experiencia previa en tecnología.
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="text-5xl mb-5">📈</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Enfoque Progresivo
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Módulos de menor a mayor complejidad. Avanza a tu propio ritmo
                con contenido estructurado y graduado.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-center text-gray-900 mb-10 tracking-tight">
            Tus Guías de Aprendizaje
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-emerald-200 rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400 transition-all duration-300">
              <div className="relative h-44 w-44 mx-auto mb-5">
                <Image
                  src={`${IMG}/Pax.png`}
                  alt="Pax — el ave de la justicia"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h4 className="text-lg font-bold text-emerald-700 mb-2">Pax</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                El ave de la justicia. Tu compañero en el viaje hacia el
                conocimiento de los derechos. Pax te guía con sabiduría y
                valentía por cada módulo.
              </p>
            </div>

            <div className="border border-emerald-200 rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400 transition-all duration-300">
              <div className="relative h-44 w-44 mx-auto mb-5">
                <Image
                  src={`${IMG}/Themis.png`}
                  alt="Themis — diosa de la ley"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h4 className="text-lg font-bold text-emerald-700 mb-2">
                Themis
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                La diosa de la ley y la justicia. Themis te enseña los
                principios fundamentales del derecho con rigor, claridad y
                vocación pedagógica.
              </p>
            </div>

            <div className="border border-emerald-200 rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400 transition-all duration-300">
              <div className="relative h-44 w-44 mx-auto mb-5">
                <Image
                  src={`${IMG}/Thot.png`}
                  alt="Thot — dios del conocimiento"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h4 className="text-lg font-bold text-emerald-700 mb-2">Thot</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                El dios del conocimiento y la escritura. Thot transforma
                conceptos complejos en aprendizaje claro, práctico y memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          PROYECTOS
      =================================================== */}
      <section id="proyectos" className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4 tracking-tight">
            Nuestros Proyectos
          </h2>
          <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto leading-relaxed">
            Seis iniciativas diseñadas para transformar la educación en derechos
            en el Ecuador.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {proyectos.map((p) => {
              const destacado = p.href === "/proyectos/derechos-en-linea";

              // "Derechos en Línea": MISMO estilo tech/HUD de la Sala de Juicios
              // (fondo azul profundo, corner-brackets, glow, acento dorado).
              // Ocupa la misma celda de la cuadrícula: no cambia tamaño.
              if (destacado) {
                return (
                  <Link key={p.nombre} href={p.href} className={h.cardHud}>
                    <div className={h.logoBox}>
                      <Image
                        src={p.imagen}
                        alt={p.nombre}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </div>
                    <h3 className={h.nombre}>{p.nombre}</h3>
                    <p className={h.desc}>{p.descripcion}</p>
                    <span className={h.ver}>
                      Ver proyecto <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                );
              }

              // Las otras 5: estilo institucional original, sin cambios.
              return (
                <div
                  key={p.nombre}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {p.proximo && (
                    <div className="flex justify-end mb-2">
                      <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                        Próximamente
                      </span>
                    </div>
                  )}

                  <div className="flex justify-center mb-5">
                    <div className="relative h-20 w-20 bg-gray-50 rounded-xl shadow-sm overflow-hidden">
                      <Image
                        src={p.imagen}
                        alt={p.nombre}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    {p.nombre}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {p.descripcion}
                  </p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-600 text-sm font-semibold transition-colors group"
                  >
                    Ver proyecto
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================
          QUIÉNES SOMOS
      =================================================== */}
      <section id="quienes-somos" className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 tracking-tight">
            Quiénes Somos
          </h2>

          <blockquote className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-l-4 border-emerald-600 rounded-r-2xl px-8 py-10 mb-10 shadow-sm">
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              "Nacimos de un sueño compartido el{" "}
              <strong className="text-emerald-800">26 de mayo de 2024</strong>{" "}
              en la ciudad de Cuenca. FUNDIPRODE fue creada por un grupo de
              jóvenes abogados que decidimos que ya no bastaba con mirar; era
              momento de actuar frente a la desigualdad y el profundo
              desconocimiento en los rincones rurales y urbanos de nuestro
              país."
            </p>
          </blockquote>

          <div className="border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0 shadow-md">
              BM
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">
                Mgtr. Byron Molina Vera
              </h3>
              <p className="text-emerald-700 font-semibold text-sm mb-3">
                Presidente — FUNDIPRODE
              </p>
              <div className="flex flex-col sm:flex-row gap-3 text-sm text-gray-600">
                <a
                  href="mailto:byrongmv@gmail.com"
                  className="hover:text-emerald-700 flex items-center gap-1.5 transition-colors"
                >
                  ✉️ byrongmv@gmail.com
                </a>
                <span className="flex items-center gap-1.5">
                  📞 099 515 8295
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          FOOTER
      =================================================== */}
      <footer className="bg-gray-900 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
            <Link href="/" className="flex items-center">
              <Image
                src={`${IMG}/Logo%20Fundiprode.jpeg`}
                alt="FUNDIPRODE"
                width={160}
                height={48}
                style={{ height: "44px", width: "auto" }}
                className="brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>

            <nav className="flex gap-8 text-sm text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">
                Inicio
              </Link>
              <Link
                href="/#proyectos"
                className="hover:text-white transition-colors"
              >
                Proyectos
              </Link>
              <Link
                href="/contacto"
                className="hover:text-white transition-colors"
              >
                Contacto
              </Link>
            </nav>
          </div>

          <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
            © 2025 FUNDIPRODE. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
