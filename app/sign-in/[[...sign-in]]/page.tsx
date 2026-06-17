import { SignIn } from "@clerk/nextjs";
import AuthSidePanel from "@/app/components/AuthSidePanel";

export default function SignInPage() {
  return (
    <div className="min-h-dvh grid lg:grid-cols-2">
      {/* Columna izquierda: contenido de marca (mismo layout que el registro) */}
      <AuthSidePanel
        titulo={
          <>
            Bienvenido de vuelta.{" "}
            <span className="text-[#4D8F6B]">Sigue aprendiendo.</span>
          </>
        }
        subtitulo="Inicia sesión para continuar con tus juegos, MOOCs y certificados digitales en la plataforma de FUNDIPRODE."
      />

      {/* Columna derecha: formulario de Clerk */}
      <div className="flex flex-col items-center justify-start bg-white px-4 py-8 sm:py-12">
        <div className="flex w-full max-w-md justify-center">
          <SignIn />
        </div>
      </div>
    </div>
  );
}
