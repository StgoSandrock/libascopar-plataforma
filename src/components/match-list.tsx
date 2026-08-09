import Link from "next/link";
import { CalendarIcon } from "@/components/icons";
import { SchoolMark } from "@/components/school-mark";
import { formatMatchDateTime, formatMatchTime } from "@/lib/dates";
import { getTeamSchool } from "@/services/league";
import type { Match } from "@/types/domain";

function statusLabel(status: Match["status"]) {
  return { scheduled: "Programado", live: "En vivo", played: "Final", postponed: "Reprogramado", cancelled: "Cancelado" }[status];
}

export function MatchList({ items, compact = false }: { items: Match[]; compact?: boolean }) {
  if (items.length === 0) return <div className="empty-state"><CalendarIcon /><h3>Sin partidos en esta vista</h3><p>Prueba otra rama, categoría o estado.</p></div>;
  return <div className={`match-list ${compact ? "match-list-compact" : ""}`}>{items.map((match) => {
    const home = getTeamSchool(match.homeTeamId); const away = getTeamSchool(match.awayTeamId);
    if (!home || !away) return null;
    return <Link className="match-row" href={`/partidos/${match.id}`} key={match.id}>
      <div className="match-meta"><span className={`status status-${match.status}`}>{statusLabel(match.status)}</span><time dateTime={match.dateTime}>{formatMatchDateTime(match.dateTime)}</time><small>Fecha {match.round}</small></div>
      <div className="match-team match-team-home"><span>{home.officialLabel}</span><SchoolMark school={home} size="sm" /></div>
      <div className="match-score">{match.status === "played" ? <><strong>{match.homeScore}</strong><i>—</i><strong>{match.awayScore}</strong></> : <><strong>{formatMatchTime(match.dateTime)}</strong></>}</div>
      <div className="match-team"><SchoolMark school={away} size="sm" /><span>{away.officialLabel}</span></div>
      <div className="match-venue"><span>{match.category}</span><small>{match.venue}</small></div>
    </Link>;
  })}</div>;
}
