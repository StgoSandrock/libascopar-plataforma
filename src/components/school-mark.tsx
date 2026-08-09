import Image from "next/image";
import type { School } from "@/types/domain";

export function SchoolMark({ school, size = "md" }: { school: School; size?: "sm" | "md" | "lg" }) {
  const pixels = size === "lg" ? 84 : size === "md" ? 52 : 38;
  return <span className={`school-mark school-mark-${size}`}><Image src={school.logoPath} width={pixels} height={pixels} sizes={`${pixels}px`} alt={`Escudo de ${school.fullName}`} /></span>;
}
