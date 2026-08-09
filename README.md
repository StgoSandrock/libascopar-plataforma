# Plataforma LIBASCOPAR

Plataforma multipágina para la competencia de básquetbol escolar LIBASCOPAR. Esta fase entrega el frontend público funcional, motor de posiciones probado, rutas dinámicas, base de autenticación staff y migración inicial para Supabase.

> Los partidos, resultados y posiciones 2026 son datos demo. Los nombres de colegios se basan en la participación pública visible en 2025. No deben presentarse como información oficial 2026.

Los escudos de colegios publicados en 2025 se incorporan con autorización expresa del propietario del proyecto. El reglamento 2025 se mantiene como referencia declarada, pero su archivo original debe agregarse cuando sea entregado por LIBASCOPAR.

## Requisitos

- Node.js 22+
- pnpm 10+
- Proyecto Supabase para autenticación y persistencia real

## Desarrollo

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre `http://localhost:3000`.

## Calidad

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Datos y arquitectura

- `src/data/mock`: información demostrativa aislada.
- `src/services/league.ts`: consultas y motor central de posiciones.
- `src/types/domain.ts`: tipos de dominio.
- `supabase/migrations`: esquema PostgreSQL, índices, RLS y roles.
- `docs/architecture.md`: descubrimiento, sitemap, supuestos y riesgos.

## Supabase

1. Crea un proyecto Supabase.
2. Ejecuta `supabase/migrations/0001_core.sql`.
3. Configura la URL pública del sitio en Auth.
4. Copia las variables de `.env.example` a `.env.local`.
5. Crea perfiles para usuarios autorizados y asigna roles.

Sin esas variables, `/staff` muestra un estado de configuración y no simula autenticación.

## Seguridad

- El panel usa magic link y valida sesión en el servidor.
- Las políticas RLS permiten lectura pública de datos publicados y mutaciones solo a roles autorizados.
- No se almacenan secretos en el repositorio ni `localStorage`.
- Los datos personales de deportistas menores quedan fuera del modelo público de esta fase.

## Deployment

Preparado para Vercel. Configura las variables de entorno en el proyecto y ejecuta el pipeline de calidad antes de publicar. El lanzamiento exige validar los datos 2026 y obtener autorización para marca, escudos y fotografías.
