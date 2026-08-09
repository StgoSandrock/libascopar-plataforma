import type { Metadata } from "next";
import { FilterTabs } from "@/components/filter-tabs";
import { MatchList } from "@/components/match-list";
import { PageHeading } from "@/components/page-heading";
import { getMatches } from "@/services/league";
import type { Branch, Category, MatchStatus } from "@/types/domain";

export const metadata: Metadata = { title: "Partidos" };

type Props = { searchParams: Promise<{ rama?: string; categoria?: string; estado?: string }> };

export default async function MatchesPage({ searchParams }: Props) {
  const query = await searchParams;
  const branch: Branch = query.rama === "masculina" ? "masculina" : "femenina";
  const allowedCategories = branch === "femenina" ? ["mini", "infantil", "superior"] : ["intermedia", "superior"];
  const category = (allowedCategories.includes(query.categoria ?? "") ? query.categoria : "superior") as Category;
  const validStatuses: MatchStatus[] = ["scheduled", "live", "played", "postponed", "cancelled"];
  const status = validStatuses.includes(query.estado as MatchStatus) ? query.estado as MatchStatus : undefined;
  const items = getMatches({ branch, category, status });
  return <><PageHeading eyebrow="Calendario" title="Partidos" description="Próximos encuentros y resultados, con filtros compartibles en la URL."/><section className="section shell"><FilterTabs pathname="/partidos" activeBranch={branch} activeCategory={category}/><div className="result-count"><p><strong>{items.length}</strong> partidos en esta vista</p><span>Hora local · Santiago de Chile</span></div><MatchList items={items}/></section></>;
}
