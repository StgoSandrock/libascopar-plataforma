import type { Metadata } from "next";
import { FilterTabs } from "@/components/filter-tabs";
import { PageHeading } from "@/components/page-heading";
import { StandingsTable } from "@/components/standings-table";
import { calculateStandings, DEMO_RULES } from "@/services/league";
import type { Branch, Category } from "@/types/domain";

export const metadata: Metadata = { title: "Posiciones" };
type Props = { searchParams: Promise<{ rama?: string; categoria?: string }> };

export default async function StandingsPage({ searchParams }: Props) {
  const query = await searchParams; const branch: Branch = query.rama === "masculina" ? "masculina" : "femenina";
  const allowed = branch === "femenina" ? ["mini", "infantil", "superior"] : ["intermedia", "superior"];
  const category = (allowed.includes(query.categoria ?? "") ? query.categoria : "superior") as Category;
  return <><PageHeading eyebrow="Competencia" title="Posiciones" description="La tabla se calcula desde una única fuente de resultados y reglas configurables."/><section className="section shell"><FilterTabs pathname="/posiciones" activeBranch={branch} activeCategory={category}/><div className="table-intro"><div><p className="eyebrow">Tabla demo</p><h2>{category} · Rama {branch}</h2></div><p>Victoria: {DEMO_RULES.pointsForWin} pts · Derrota: {DEMO_RULES.pointsForLoss} pt<br/><span>Desempate: diferencia, puntos a favor.</span></p></div><StandingsTable rows={calculateStandings(branch, category)}/><div className="legend"><span><b>PG</b> partidos ganados</span><span><b>PP</b> partidos perdidos</span><span><b>PF/PC</b> puntos a favor/en contra</span><span><b>DIF</b> diferencia</span></div></section></>;
}
