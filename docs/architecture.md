# LIBASCOPAR — descubrimiento y arquitectura

## Qué entendimos

LIBASCOPAR administra básquetbol escolar en Chile. La evidencia pública disponible corresponde principalmente a 2025 y confirma ramas femenina y masculina, con categorías distintas por rama. La nómina, fixture, reglamento, recintos y activos 2026 todavía requieren validación oficial.

## Objetivo de producto

Dar respuesta rápida a cinco preguntas: cuándo juega un colegio, cómo salió, en qué posición está, contra quién juega después y qué ocurre en la competencia. El sitio público prioriza datos; el panel privado prepara la operación sin exponer controles administrativos.

## Sitemap implementado

- `/` — tablero deportivo
- `/temporada` — centro de competencia
- `/partidos` y `/partidos/[id]` — calendario, resultados y ficha
- `/posiciones` — tablas calculadas
- `/colegios` y `/colegios/[slug]` — directorio y ficha
- `/institucional` — información confirmada y estado de preparación
- `/reglamentos` — referencia documental 2025 y estado de publicación
- `/staff` — acceso real por magic link cuando Supabase está configurado

## Modelo competitivo

- Deporte: básquetbol.
- Ramas: femenina y masculina.
- Categorías 2025 observadas: femenina (Mini, Infantil, Superior), masculina (Intermedia, Superior).
- Temporadas separadas y reglas de tabla configurables por categoría.
- Los datos demo usan 2 puntos por victoria y 1 por derrota. Este supuesto debe reemplazarse por el reglamento 2026.

## Modelo de datos

`Season → Category → Team → Match`, con `School` independiente de las temporadas. `Venue` evita duplicación de recintos. `Profile` define RBAC y `AuditLog` conserva cambios sensibles. Los resultados son la fuente única para posiciones.

## Sistema visual

Azul tinta, marfil y rojo marcador; tipografía condensada de alto impacto en titulares y una sans legible en datos. La geometría toma referencias de líneas de cancha y tableros, sin usar fotografías ni escudos pendientes de autorización.

## Riesgos y supuestos

- Todo resultado, posición y fecha 2026 incluido en esta fase es demostrativo.
- No se publican perfiles de deportistas menores.
- Los 35 escudos publicados en 2025 se incorporaron después de recibir autorización expresa del propietario del proyecto.
- El reglamento 2025 fue indicado como referencia, pero su archivo íntegro no estaba disponible en el dossier ni en el sitio público consultado.
- El acceso staff queda inactivo de forma segura mientras falten variables de Supabase.
