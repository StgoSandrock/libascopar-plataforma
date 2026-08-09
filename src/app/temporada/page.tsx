import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, CalendarIcon, SchoolsIcon, TrophyIcon } from "@/components/icons";
import { MatchList } from "@/components/match-list";
import { PageHeading } from "@/components/page-heading";
import { SectionHeading } from "@/components/section-heading";
import { StandingsTable } from "@/components/standings-table";
import { calculateStandings, getMatches } from "@/services/league";

export const metadata: Metadata = { title: "Temporada 2026" };

export default function SeasonPage() {
  return <><PageHeading eyebrow="Competencia" title="Temporada 2026" description="Un centro de control para recorrer fixture, resultados y posiciones por rama y categoría."/><section className="section shell"><div className="season-grid"><Link href="/partidos"><CalendarIcon/><span><small>Programación</small><strong>Partidos y resultados</strong><p>Explora la fecha y filtra por categoría.</p></span><ArrowIcon/></Link><Link href="/posiciones"><TrophyIcon/><span><small>Rendimiento</small><strong>Posiciones</strong><p>Tablas calculadas desde cada resultado.</p></span><ArrowIcon/></Link><Link href="/colegios"><SchoolsIcon/><span><small>Comunidad</small><strong>Colegios</strong><p>Participación histórica por rama.</p></span><ArrowIcon/></Link></div></section><section className="section shell"><SectionHeading eyebrow="Superior femenina" title="Próxima fecha" href="/partidos"/><MatchList items={getMatches({ branch: "femenina", category: "superior", status: "scheduled" })}/></section><section className="section shell"><SectionHeading eyebrow="Resumen demo" title="Posiciones" href="/posiciones"/><StandingsTable rows={calculateStandings("femenina", "superior")} limit={5}/></section></>;
}
