import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHeading } from "@/components/page-heading";
import { SchoolMark } from "@/components/school-mark";
import { schools } from "@/data/mock/league";

export const metadata: Metadata = { title: "Colegios" };

export default function SchoolsPage() {
  const sorted = schools.toSorted((a, b) => a.officialLabel.localeCompare(b.officialLabel, "es-CL"));
  return <><PageHeading eyebrow="Comunidad" title="Colegios" description="Instituciones con participación visible en la temporada pública 2025; la nómina 2026 está pendiente de validación."/><section className="section shell"><div className="school-directory-head"><p><strong>{sorted.length}</strong> instituciones cargadas en esta fase</p><span>Los nombres pendientes están marcados.</span></div><div className="school-grid">{sorted.map((school) => <Link className="school-card" href={`/colegios/${school.slug}`} key={school.id}><div className="school-card-top"><SchoolMark school={school} size="lg"/><span className={school.verified ? "verified" : "pending"}>{school.verified ? "Verificado 2025" : "Por confirmar"}</span></div><div><h2>{school.officialLabel}</h2><p>{school.fullName}</p></div><div className="school-card-meta"><span>{school.branches.join(" + ")}</span><span>{school.categories.length} categorías</span><ArrowIcon/></div></Link>)}</div></section></>;
}
