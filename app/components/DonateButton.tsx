"use client";

// Componente cliente reutilizable para abrir el modal de donación
// desde páginas de servidor (dashboard, etc.)
import { useState } from "react";
import DonateModal from "./DonateModal";

export default function DonateButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
      >
        💛 Realizar una donación
      </button>
      {open && <DonateModal onClose={() => setOpen(false)} />}
    </>
  );
}
