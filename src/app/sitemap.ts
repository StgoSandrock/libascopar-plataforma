import type { MetadataRoute } from "next";
import { schools } from "@/data/mock/league";
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"; const routes = ["", "/temporada", "/partidos", "/posiciones", "/colegios", "/reglamentos", "/institucional"]; return [...routes.map((route) => ({ url: `${base}${route}`, changeFrequency: "weekly" as const, priority: route ? 0.8 : 1 })), ...schools.map((school) => ({ url: `${base}/colegios/${school.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }))]; }
