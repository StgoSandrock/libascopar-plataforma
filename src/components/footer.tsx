import Link from "next/link";
import { Brand } from "@/components/brand";

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-grid"><Brand /><div><strong>Competencia</strong><Link href="/partidos">Partidos</Link><Link href="/posiciones">Posiciones</Link><Link href="/colegios">Colegios</Link></div><div><strong>Organización</strong><Link href="/reglamentos">Reglamentos</Link><Link href="/institucional">La liga</Link><a href="mailto:libascopar@gmail.com">Contacto</a><Link href="/staff">Acceso staff</Link></div><div className="footer-note"><span>Proyecto en preparación</span><p>Los datos deportivos 2026 requieren validación oficial antes de publicar.</p></div></div><div className="shell footer-bottom"><small>© 2026 LIBASCOPAR · Plataforma en desarrollo</small><small>Privacidad de deportistas menores como principio de diseño.</small></div></footer>;
}
