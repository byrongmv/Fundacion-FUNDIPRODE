import fs from "fs";
import path from "path";
import Link from "next/link";
import Image from "next/image";
import GuiasAprendizaje from "./components/GuiasAprendizaje";
import ConoceFundiprode from "./components/ConoceFundiprode";
import HeroPlasma from "./components/HeroPlasma";
import CarruselProyectos from "./components/CarruselProyectos";
import SeccionDerechosEnLinea from "./components/SeccionDerechosEnLinea";
import VideoProyecto from "./components/VideoProyecto";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

// Detecta qué imágenes de fondo del carrusel existen en /public, por
// convención de nombre (derechos / escuela / mueve / yanapay / mediacion /
// guardianes, con extensión .jpg/.jpeg/.png/.webp). Si una no existe, ese
// proyecto usa su texto gigante. Así, al copiar las imágenes basta recargar
// la portada: no hay que tocar código.
function leerFondosCarrusel(): Record<string, string> {
  const slugs = [
    "derechos",
    "escuela",
    "mueve",
    "yanapay",
    "mediacion",
    "guardianes",
  ];
  const dir = path.join(
    process.cwd(),
    "public",
    "Imagenes Fase 1 WEB FUNDIPRODE",
    "fondos-carrusel",
  );
  const mapa: Record<string, string> = {};
  let archivos: string[] = [];
  try {
    archivos = fs.readdirSync(dir);
  } catch {
    return mapa; // la carpeta aún no existe: sin fondos
  }
  for (const slug of slugs) {
    const encontrado = archivos.find(
      (f) =>
        /\.(jpe?g|png|webp)$/i.test(f) &&
        f.slice(0, f.lastIndexOf(".")).toLowerCase() === slug,
    );
    if (encontrado) {
      mapa[slug] =
        "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/fondos-carrusel/" +
        encodeURIComponent(encontrado);
    }
  }
  return mapa;
}

export default function HomePage() {
  const fondosCarrusel = leerFondosCarrusel();
  return (
    <div className="font-sans">
      {/* ===================================================
          HERO
      =================================================== */}
      <section className="relative bg-[#143626] text-white py-32 px-4 overflow-hidden">
        {/* Fondo animado: corriente de luz verde (WebGL, versión sobria).
            Degrada a estático en móvil / sin WebGL / reduced-motion. */}
        <HeroPlasma />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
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
          CONOCE FUNDIPRODE (Container Scroll 3D)
      =================================================== */}
      <ConoceFundiprode />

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

          {/* Espacio de video de la plataforma (entre Innovación y Guías) */}
          <VideoProyecto proyecto="la plataforma" />

          <GuiasAprendizaje />
        </div>
      </section>

      {/* ===================================================
          DERECHOS EN LÍNEA (banner + cómo funciona)
      =================================================== */}
      <SeccionDerechosEnLinea />

      {/* ===================================================
          PROYECTOS — Carrusel 3D giratorio (sección oficial).
          Reemplaza la antigua cuadrícula. La versión anterior quedó
          respaldada en backups/page.tsx.proyectos-grid.2026-06-17.bak
      =================================================== */}
      <CarruselProyectos fondos={fondosCarrusel} />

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

            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-400">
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
