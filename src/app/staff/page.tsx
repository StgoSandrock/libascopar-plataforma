import type { Metadata } from "next";
import Link from "next/link";
import { LockIcon } from "@/components/icons";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requestAccess, signOut } from "./actions";

export const metadata: Metadata = { title: "Staff", robots: { index: false, follow: false } };
type Props = { searchParams: Promise<{ error?: string; sent?: string }> };

export default async function StaffPage({ searchParams }: Props) {
  const query = await searchParams; const configured = isSupabaseConfigured();
  const user = configured ? (await (await createSupabaseServerClient()).auth.getUser()).data.user : null;
  if (user) return <section className="staff-shell"><div className="staff-top"><div><span>LIBASCOPAR / Staff</span><h1>Centro de operaciones</h1></div><form action={signOut}><button className="button button-quiet">Cerrar sesión</button></form></div><div className="staff-grid"><article><small>Partidos</small><strong>0</strong><p>Conecta la base de datos para comenzar.</p><Link href="/partidos">Ver sitio público →</Link></article><article><small>Datos pendientes</small><strong>4</strong><p>Fixture, reglamento, recintos y equipos 2026.</p></article><article><small>Estado</small><strong>Seguro</strong><p>Sesión autenticada mediante enlace mágico.</p></article></div><div className="staff-empty"><LockIcon/><h2>El panel está autenticado y listo para datos reales.</h2><p>Las mutaciones se habilitarán cuando se aplique la migración y se definan roles en Supabase.</p></div></section>;
  return <section className="staff-login"><div className="staff-login-brand"><span>LIBASCOPAR / Staff</span><h1>Gestiona la liga.<br/>No el código.</h1><p>Acceso privado para el equipo responsable de partidos, resultados y contenido.</p><div className="security-list"><span><LockIcon/>Enlace de acceso de un solo uso</span><span><LockIcon/>Permisos verificados en servidor</span><span><LockIcon/>Auditoría preparada en base de datos</span></div></div><div className="login-panel"><LockIcon/><p className="eyebrow">Acceso restringido</p><h2>Entrar al panel</h2>{configured ? <>{query.sent ? <div className="form-message success">Revisa tu correo para continuar.</div> : null}{query.error ? <div className="form-message error">No pudimos iniciar el acceso. Revisa el correo e intenta otra vez.</div> : null}<form action={requestAccess}><label htmlFor="email">Correo autorizado</label><input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@organizacion.cl" required/><button className="button button-primary" type="submit">Enviar enlace seguro</button></form></> : <div className="config-state"><strong>Integración preparada</strong><p>Agrega las variables de Supabase indicadas en <code>.env.example</code> para activar el acceso real.</p></div>}<Link className="back-link" href="/">← Volver al sitio público</Link></div></section>;
}
