import Link from "next/link";
import { Brand } from "@/components/brand";
import { LockIcon } from "@/components/icons";

const links = [
  ["Temporada", "/temporada"], ["Partidos", "/partidos"], ["Posiciones", "/posiciones"],
  ["Colegios", "/colegios"], ["Reglamentos", "/reglamentos"], ["La liga", "/institucional"],
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="header-utility"><div className="shell utility-inner"><span>Temporada demo 2026</span><span>Chile · America/Santiago</span></div></div>
      <div className="shell header-main">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link className="staff-link" href="/staff"><LockIcon /> Staff</Link>
      </div>
    </header>
  );
}
