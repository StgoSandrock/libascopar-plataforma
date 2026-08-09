import type { Metadata } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import { DemoBanner } from "@/components/demo-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const archivoBlack = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "LIBASCOPAR · Básquetbol escolar", template: "%s · LIBASCOPAR" },
  description: "Partidos, posiciones y colegios de la liga de básquetbol escolar LIBASCOPAR.",
  openGraph: { title: "LIBASCOPAR", description: "La competencia escolar, en un solo lugar.", type: "website", locale: "es_CL" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={`${archivo.variable} ${archivoBlack.variable}`}><a className="skip-link" href="#contenido">Saltar al contenido</a><DemoBanner /><Header /><main id="contenido">{children}</main><Footer /><MobileNav /></body></html>;
}
