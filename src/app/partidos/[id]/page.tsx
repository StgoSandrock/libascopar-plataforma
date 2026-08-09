import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, CalendarIcon, CourtIcon } from "@/components/icons";
import { SchoolMark } from "@/components/school-mark";
import { matches } from "@/data/mock/league";
import { formatLongMatchDateTime, formatMatchTime } from "@/lib/dates";
import { getTeamSchool } from "@/services/league";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() { return matches.map((match) => ({ id: match.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { id } = await params; const match = matches.find((item) => item.id === id); return { title: match ? `Partido · ${match.category}` : "Partido" }; }

export default async function MatchPage({ params }: Props) {
  const { id } = await params; const match = matches.find((item) => item.id === id); if (!match) notFound();
  const home = getTeamSchool(match.homeTeamId); const away = getTeamSchool(match.awayTeamId); if (!home || !away) notFound();
  const played = match.status === "played";
  return <><section className="match-hero"><div className="shell"><Link className="back-link" href="/partidos">← Volver a partidos</Link><div className="match-kicker"><span className={`status status-${match.status}`}>{played ? "Final" : "Programado"}</span><span>{match.branch} · {match.category}</span><span>Fecha {match.round}</span></div><div className="scoreboard"><div className="scoreboard-team"><SchoolMark school={home} size="lg"/><h1>{home.officialLabel}</h1><p>Local</p></div><div className="scoreboard-score">{played ? <><strong>{match.homeScore}</strong><i>—</i><strong>{match.awayScore}</strong></> : <><small>Próximo encuentro</small><strong>{formatMatchTime(match.dateTime)}</strong></>}</div><div className="scoreboard-team"><SchoolMark school={away} size="lg"/><h1>{away.officialLabel}</h1><p>Visita</p></div></div></div></section><section className="section shell"><div className="match-detail-grid"><article><h2>Información del partido</h2><dl className="detail-list"><div><dt><CalendarIcon/>Fecha y hora</dt><dd>{formatLongMatchDateTime(match.dateTime)}</dd></div><div><dt><CourtIcon/>Recinto</dt><dd>{match.venue}</dd></div></dl></article><aside className="data-card"><span>Datos demo</span><h2>Esta ficha valida la experiencia.</h2><p>El acta, parciales y estadísticas individuales aparecerán cuando exista una fuente oficial autorizada.</p><Link className="text-link" href="/institucional">Conocer el estado de datos<ArrowIcon/></Link></aside></div></section></>;
}
