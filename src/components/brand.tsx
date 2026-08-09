import Link from "next/link";
import { BallIcon } from "@/components/icons";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="LIBASCOPAR, inicio">
      <span className="brand-mark"><BallIcon /></span>
      <span><strong>LIBASCOPAR</strong><small>Básquetbol escolar</small></span>
    </Link>
  );
}
