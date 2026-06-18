import { MessageCircle } from "lucide-react";

// Botón flotante de WhatsApp, fijo en la esquina inferior derecha de todas las
// páginas (se monta en el layout). Verde institucional #4D8F6B, pulso suave en
// CSS y tooltip en hover. Reduce su tamaño en móvil para no tapar contenido.
const WHATSAPP_URL =
  "https://wa.me/593995158295?text=Hola%2C%20tengo%20una%20consulta%20sobre%20FUNDIPRODE";

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14"
    >
      {/* Pulso suave (onda que se expande detrás del botón) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#4D8F6B] opacity-40 animate-ping"
      />

      {/* Botón */}
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#4D8F6B] text-white shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 sm:h-14 sm:w-14">
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </span>

      {/* Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100"
      >
        Escríbenos por WhatsApp
      </span>
    </a>
  );
}
