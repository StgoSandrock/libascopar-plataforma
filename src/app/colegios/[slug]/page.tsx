import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import { MatchList } from "@/components/match-list";
import { SchoolMark } from "@/components/school-mark";
import { SectionHeading } from "@/components/section-heading";
import { schools, teams } from "@/data/mock/league";
import { getSchoolBySlug, getSchoolMatches } from "@/services/league";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return schools.map((school) => ({ slug: school.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const school = getSchoolBySlug(slug); return { title: school?.officialLabel ?? "Colegio" }; }

export default async function SchoolPage({ params }: Props) {
  const { slug } = await params; const school = getSchoolBySlug(slug); if (!school) notFound();
  const schoolTeams = teams.filter((team) => team.schoolId === school.id); const schoolMatches = getSchoolMatches(school.id).slice(0, 5);
  return <><section className="school-hero"><div className="shell"><Link className="back-link" href="/colegios">← Todos los colegios</Link><div className="school-title"><SchoolMark school={school} size="lg"/><div><p className="eyebrow">Institución participante</p><h1>{school.officialLabel}</h1><p>{school.fullName}</p></div></div><span className={school.verified ? "verified" : "pending"}>{school.verified ? "Nombre verificado en fuente 2025" : "Nombre completo pendiente de confirmación"}</span></div></section><section className="section shell school-layout"><div><SectionHeading eyebrow="Actividad" title="Partidos relacionados"/><MatchList items={schoolMatches}/></div><aside><h2>Participación cargada</h2>{schoolTeams.length ? <ul>{schoolTeams.map((team) => <li key={team.id}><span>{team.branch}</span><strong>{team.category}</strong></li>)}</ul> : <p className="muted">La participación 2026 todavía no está cargada.</p>}<div className="privacy-note"><strong>Privacidad primero</strong><p>La ficha pública no expone datos personales de deportistas menores.</p></div><Link className="text-link" href="/institucional">Política de datos<ArrowIcon/></Link></aside></section></>;
}
