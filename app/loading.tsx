import Image from "next/image";

const IMG = "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE";

// Página de carga global: Thot (aprendizaje) centrado, con rebote suave.
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-white px-4">
      <Image
        src={`${IMG}/Thot.png`}
        alt="Thot"
        width={140}
        height={140}
        className="h-[120px] w-auto animate-bounce motion-reduce:animate-none"
        priority
      />
      <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">
        Cargando…
      </p>
    </div>
  );
}
