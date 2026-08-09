import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export function SectionHeading({ eyebrow, title, href, linkLabel }: { eyebrow?: string; title: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><div>{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}<h2>{title}</h2></div>{href ? <Link className="text-link" href={href}>{linkLabel ?? "Ver todo"}<ArrowIcon /></Link> : null}</div>;
}
