import Link from "next/link";
export default function NotFound() { return <section className="error-page"><p className="eyebrow">Error 404</p><h1>Esta jugada no existe.</h1><p>La página pudo cambiar o el enlace no es correcto.</p><Link className="button button-primary" href="/">Volver al inicio</Link></section>; }
