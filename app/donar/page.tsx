import Image from "next/image";
import { Heart, Users, Award, Shield } from "lucide-react";
import FormularioDonante from "./FormularioDonante";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

export const metadata = {
  title: "Apoya nuestra causa — FUNDIPRODE",
};

const razones = [
  { Icono: Heart, texto: "Educación gratuita para todos" },
  { Icono: Users, texto: "Llegamos a comunidades vulnerables" },
  { Icono: Award, texto: "Formamos defensores de derechos" },
];

export default function DonarPage() {
  return (
    <div className="bg-white">
      {/* ===== HERO ===== */}
      <section className="bg-[#4D8F6B] px-4 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Themis, embajadora de la causa */}
            <Image
              src={`${IMG}/Themis.png`}
              alt="Themis"
              width={120}
              height={120}
              className="h-[100px] w-auto avatar-fadein"
            />
            <h1 className="font-[family-name:var(--font-title)] text-4xl sm:text-5xl font-extrabold tracking-tight">
              Sé parte del cambio
            </h1>
          </div>
          <p className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-body)] text-base sm:text-lg leading-relaxed text-emerald-50">
            Tu apoyo permite que más niños, jóvenes y adultos en Ecuador conozcan
            y defiendan sus derechos.
          </p>
        </div>
      </section>

      {/* ===== ¿POR QUÉ DONAR? ===== */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center font-[family-name:var(--font-title)] text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            ¿Por qué donar?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {razones.map(({ Icono, texto }) => (
              <div
                key={texto}
                className="flex flex-col items-center rounded-3xl border border-emerald-100 bg-emerald-50/40 p-8 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4D8F6B] text-white shadow">
                  <Icono className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="mt-4 font-[family-name:var(--font-title)] text-base font-bold text-gray-900">
                  {texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FORMULARIO DE DONANTES PIONEROS ===== */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 shadow-lg">
          <FormularioDonante />

          {/* 2.3 · Protección de datos */}
          <div className="mt-6 flex items-start gap-2 border-t border-gray-100 pt-5">
            <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#4D8F6B]" aria-hidden="true" />
            <p className="font-[family-name:var(--font-body)] text-xs leading-relaxed text-gray-500">
              Tus datos están protegidos conforme a la LOPDP Ecuador. Solo serán
              usados para coordinar tu donación.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
