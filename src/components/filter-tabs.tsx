import Link from "next/link";

export function FilterTabs({ pathname, activeBranch, activeCategory }: { pathname: string; activeBranch: string; activeCategory: string }) {
  const href = (branch: string, category: string) => `${pathname}?rama=${branch}&categoria=${category}`;
  return <div className="filter-bar"><div className="filter-group" aria-label="Filtrar rama"><span>Rama</span>{["femenina", "masculina"].map((branch) => <Link className={activeBranch === branch ? "active" : ""} href={href(branch, branch === "femenina" && activeCategory === "intermedia" ? "superior" : activeCategory)} key={branch}>{branch}</Link>)}</div><div className="filter-group" aria-label="Filtrar categoría"><span>Categoría</span>{(activeBranch === "femenina" ? ["mini", "infantil", "superior"] : ["intermedia", "superior"]).map((category) => <Link className={activeCategory === category ? "active" : ""} href={href(activeBranch, category)} key={category}>{category}</Link>)}</div></div>;
}
