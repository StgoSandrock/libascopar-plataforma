import Link from "next/link";
import { ArrowIcon, BallIcon, CalendarIcon, CourtIcon, TrophyIcon } from "@/components/icons";
import { MatchList } from "@/components/match-list";
import { SchoolMark } from "@/components/school-mark";
import { SectionHeading } from "@/components/section-heading";
import { StandingsTable } from "@/components/standings-table";
import { formatMatchDay, formatMatchTime } from "@/lib/dates";
import { calculateStandings, getMatches, getTeamSchool } from "@/services/league";

export default function HomePage() {
  const upcoming = getMatches({ status: "scheduled" }).slice(0, 3);
  const recent = getMatches({ status: "played" }).toSorted((a, b) => b.dateTime.localeCompare(a.dateTime)).slice(0, 3);
  const standings = calculateStandings("femenina", "superior");
  const next = upcoming[0];
  const home = next ? getTeamSchool(next.homeTeamId) : undefined;
  const away = next ? getTeamSchool(next.awayTeamId) : undefined;
  return <>
    <section className="hero"><div className="shell hero-grid"><div className="hero-copy"><p className="eyebrow">Temporada demo · 2026</p><h1>La competencia escolar,<br/><em>en un solo lugar.</em></h1><p className="hero-lead">Partidos, resultados y posiciones de LIBASCOPAR, diseñados para llegar a la información importante en segundos.</p><div className="hero-actions"><Link className="button button-primary" href="/partidos">Ver partidos<ArrowIcon /></Link><Link className="button button-quiet" href="/posiciones">Explorar posiciones</Link></div><div className="hero-facts"><span><strong>2</strong> ramas</span><span><strong>4</strong> categorías</span><span><strong>35</strong> colegios históricos</span></div></div>
    <div className="feature-score"><div className="court-lines" aria-hidden="true"><span></span></div><div className="feature-top"><span>Próximo partido</span><span>Fecha {next?.round}</span></div>{home && away && next ? <><div className="feature-teams"><div><SchoolMark school={home} size="lg"/><strong>{home.officialLabel}</strong></div><div className="tipoff"><small>{formatMatchDay(next.dateTime)}</small><b>{formatMatchTime(next.dateTime)}</b><i>VS</i></div><div><SchoolMark school={away} size="lg"/><strong>{away.officialLabel}</strong></div></div><div className="feature-bottom"><CourtIcon /><span>{next.venue}</span><Link href={`/partidos/${next.id}`} aria-label="Ver detalle del próximo partido"><ArrowIcon /></Link></div></> : null}</div></div></section>

    <section className="quick-links"><div className="shell quick-grid"><Link href="/partidos"><CalendarIcon /><span><small>Calendario</small><strong>Próximos partidos</strong></span><ArrowIcon /></Link><Link href="/posiciones"><TrophyIcon /><span><small>Competencia</small><strong>Tablas de posiciones</strong></span><ArrowIcon /></Link><Link href="/colegios"><BallIcon /><span><small>Participantes</small><strong>Colegios y equipos</strong></span><ArrowIcon /></Link></div></section>

    <section className="section shell"><SectionHeading eyebrow="En cancha" title="Próximos partidos" href="/partidos?estado=scheduled" linkLabel="Ver calendario"/><MatchList items={upcoming} compact /></section>

    <section className="ink-section"><div className="shell split-section"><div><SectionHeading eyebrow="Superior femenina · Demo" title="Así está la tabla" href="/posiciones" linkLabel="Tabla completa"/><StandingsTable rows={standings} limit={5}/></div><aside className="leaders-panel"><p className="eyebrow">Pulso de la fecha</p><h2>El dato,<br/>sin ruido.</h2><div className="leader-stat"><span>01</span><div><small>Mejor diferencia</small><strong>+12</strong><p>Colegio Alemán · 1 PJ</p></div></div><div className="leader-stat"><span>02</span><div><small>Mayor anotación</small><strong>58</strong><p>Puntos en un partido</p></div></div><p className="demo-note">Estadísticas generadas desde resultados demo. Se reemplazarán al conectar la fuente oficial.</p></aside></div></section>

    <section className="section shell"><SectionHeading eyebrow="Resultados" title="Lo último de la liga" href="/partidos?estado=played" linkLabel="Todos los resultados"/><MatchList items={recent} compact /></section>

    <section className="cta-band"><div className="shell"><div><p className="eyebrow">Temporada 2026</p><h2>La información oficial empieza con datos confiables.</h2></div><p>El sistema está listo para recibir fixture, reglamentos, recintos y resultados validados por LIBASCOPAR.</p><Link className="button button-light" href="/institucional">Estado del proyecto<ArrowIcon /></Link></div></section>
  </>;
}
