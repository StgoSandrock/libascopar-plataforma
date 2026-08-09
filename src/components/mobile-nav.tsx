import Link from "next/link";
import { BallIcon, CourtIcon, SchoolsIcon, TrophyIcon } from "@/components/icons";

const items = [
  { label: "Inicio", href: "/", icon: BallIcon },
  { label: "Partidos", href: "/partidos", icon: CourtIcon },
  { label: "Tabla", href: "/posiciones", icon: TrophyIcon },
  { label: "Colegios", href: "/colegios", icon: SchoolsIcon },
];

export function MobileNav() {
  return <nav className="mobile-nav" aria-label="Navegación móvil">{items.map(({ label, href, icon: Icon }) => <Link href={href} key={href}><Icon /><span>{label}</span></Link>)}</nav>;
}
