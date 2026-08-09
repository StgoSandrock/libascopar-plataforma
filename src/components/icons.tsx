import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function ArrowIcon(props: IconProps) { return <svg {...base} {...props}><path d="M5 12h14M14 7l5 5-5 5" /></svg>; }
export function CalendarIcon(props: IconProps) { return <svg {...base} {...props}><path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z" /></svg>; }
export function TrophyIcon(props: IconProps) { return <svg {...base} {...props}><path d="M8 4h8v4a4 4 0 0 1-8 0V4ZM9 15h6M12 12v3M8 20h8" /><path d="M8 6H5v1a4 4 0 0 0 4 4M16 6h3v1a4 4 0 0 1-4 4" /></svg>; }
export function SchoolsIcon(props: IconProps) { return <svg {...base} {...props}><path d="m3 10 9-6 9 6-9 6-9-6Z" /><path d="M7 13v5c3 2 7 2 10 0v-5M21 10v6" /></svg>; }
export function CourtIcon(props: IconProps) { return <svg {...base} {...props}><rect x="3" y="5" width="18" height="14" rx="1" /><circle cx="12" cy="12" r="3" /><path d="M3 12h6M15 12h6M7 5v14M17 5v14" /></svg>; }
export function MenuIcon(props: IconProps) { return <svg {...base} {...props}><path d="M4 7h16M4 12h16M4 17h16" /></svg>; }
export function LockIcon(props: IconProps) { return <svg {...base} {...props}><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>; }
export function BallIcon(props: IconProps) { return <svg {...base} {...props}><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6c3.5 2 5.5 6.2 5.2 12.2M18.4 18.4c-3.5-2-5.5-6.2-5.2-12.2M3.2 13c5-1.2 10.5-1.2 17.6 0M12 3c.2 5.1 3.4 8.4 9 9" /></svg>; }
