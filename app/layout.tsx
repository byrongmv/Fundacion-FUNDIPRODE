import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins, Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "./components/Header";
import WhatsAppButton from "./components/WhatsAppButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Tipografía oficial del Manual de Marca FUNDIPRODE: Poppins (títulos) + Inter
// (texto). Se exponen como variables CSS para los juegos de "Derechos en Línea".
const poppins = Poppins({
  variable: "--font-title",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FUNDIPRODE — Fundación de Difusión y Promulgación de Derechos",
  description:
    "Aprende tus Derechos. Online. Interactivo. Sabes que tienes derechos, pero ¿sabes cómo aplicarlos?",
  icons: {
    icon: "/Imagenes%20Fase%201%20WEB%20FUNDIPRODE/logo%20redondo%20fundiprode.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900" suppressHydrationWarning={true}>
        {/* ClerkProvider envuelve toda la app para habilitar autenticación */}
        <ClerkProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <WhatsAppButton />
        </ClerkProvider>
      </body>
    </html>
  );
}
