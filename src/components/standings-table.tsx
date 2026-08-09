import Link from "next/link";
import { SchoolMark } from "@/components/school-mark";
import { getSchool } from "@/services/league";
import type { Standing } from "@/types/domain";

export function StandingsTable({ rows, limit }: { rows: Standing[]; limit?: number }) {
  const visible = limit ? rows.slice(0, limit) : rows;
  return <div className="table-scroll" tabIndex={0} aria-label="Tabla de posiciones desplazable">
    <table className="standings-table">
      <thead><tr><th scope="col">Pos.</th><th scope="col">Colegio</th><th scope="col">PJ</th><th scope="col">PG</th><th scope="col">PP</th><th scope="col">PF</th><th scope="col">PC</th><th scope="col">DIF</th><th scope="col">PTS</th></tr></thead>
      <tbody>{visible.map((row) => { const school = getSchool(row.team.schoolId); if (!school) return null; return <tr key={row.team.id}><td className="rank">{row.rank}</td><th scope="row"><Link href={`/colegios/${school.slug}`}><SchoolMark school={school} size="sm" /><span>{school.officialLabel}</span></Link></th><td>{row.played}</td><td>{row.wins}</td><td>{row.losses}</td><td>{row.pointsFor}</td><td>{row.pointsAgainst}</td><td>{row.differential > 0 ? `+${row.differential}` : row.differential}</td><td className="points">{row.tablePoints}</td></tr>; })}</tbody>
    </table>
  </div>;
}
