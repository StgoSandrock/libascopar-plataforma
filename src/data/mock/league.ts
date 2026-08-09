import type { Match, School, Season, Team } from "@/types/domain";

export const currentSeason: Season = {
  id: "season-demo-2026",
  year: 2026,
  name: "Temporada demo 2026",
  status: "demo",
};

export const schools: School[] = [
  { id: "alianza", officialLabel: "ALIANZA", fullName: "Alianza Francesa", slug: "alianza-francesa", logoPath: "/teams/alianza-francesa.png", branches: ["femenina"], categories: ["mini", "infantil", "superior"], verified: true },
  { id: "andree", officialLabel: "ANDREE", fullName: "Andrée English School", slug: "andree", logoPath: "/teams/andree.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "british", officialLabel: "BRITISH", fullName: "Nombre completo por confirmar", slug: "british", logoPath: "/teams/british.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: false },
  { id: "calasanz", officialLabel: "CALASANZ", fullName: "Colegio Calasanz", slug: "calasanz", logoPath: "/teams/calasanz.jpg", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "carampangue", officialLabel: "CARAMPANGUE", fullName: "Colegio Carampangue", slug: "carampangue", logoPath: "/teams/carampangue.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "alem", officialLabel: "COL. ALEMÁN", fullName: "Colegio Alemán de Santiago", slug: "colegio-aleman", logoPath: "/teams/colegio-aleman.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "compostela", officialLabel: "COMPOSTELA", fullName: "Liceo Polivalente Santiago de Compostela", slug: "compostela", logoPath: "/teams/compostela.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "english", officialLabel: "ENGLISH", fullName: "Nombre completo por confirmar", slug: "english", logoPath: "/teams/english.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: false },
  { id: "ercilla", officialLabel: "ERCILLA", fullName: "Colegio Ercilla", slug: "ercilla", logoPath: "/teams/ercilla.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "green", officialLabel: "GREENLAND", fullName: "The Greenland School", slug: "greenland", logoPath: "/teams/greenland.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "teresiana", officialLabel: "I TERESIANA", fullName: "Colegio Institución Teresiana", slug: "institucion-teresiana", logoPath: "/teams/institucion-teresiana.webp", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "kent", officialLabel: "KENT", fullName: "The Kent School", slug: "kent", logoPath: "/teams/kent.png", branches: ["femenina"], categories: ["mini", "infantil", "superior"], verified: true },
  { id: "lasalle", officialLabel: "LA SALLE", fullName: "Colegio de La Salle", slug: "la-salle", logoPath: "/teams/la-salle.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "girouette", officialLabel: "L.GIROUETTE", fullName: "Colegio La Girouette", slug: "la-girouette", logoPath: "/teams/la-girouette.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "lincoln", officialLabel: "LINCOLN", fullName: "Lincoln College", slug: "lincoln", logoPath: "/teams/lincoln.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "mision", officialLabel: "L MISIÓN", fullName: "Colegio La Misión", slug: "la-mision", logoPath: "/teams/la-mision.png", branches: ["femenina"], categories: ["mini", "infantil", "superior"], verified: true },
  { id: "manq", officialLabel: "MANQUEHUE", fullName: "Colegio de los Sagrados Corazones de Manquehue", slug: "manquehue", logoPath: "/teams/manquehue.webp", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "mayorp", officialLabel: "MAYOR P", fullName: "Colegio Mayor de Peñalolén", slug: "mayor-penalolen", logoPath: "/teams/mayor-penalolen.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "ndame", officialLabel: "N DAME", fullName: "Colegio Notre Dame", slug: "notre-dame", logoPath: "/teams/notre-dame.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "nido", officialLabel: "NIDO DE ÁGUILA", fullName: "International School Nido de Águilas", slug: "nido-de-aguilas", logoPath: "/teams/nido-de-aguilas.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "patrocinio", officialLabel: "PATROCINIO", fullName: "Colegio El Patrocinio de San José", slug: "patrocinio", logoPath: "/teams/patrocinio.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "sesteban", officialLabel: "S ESTEBAN", fullName: "Colegio San Esteban Diácono", slug: "san-esteban", logoPath: "/teams/san-esteban.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "sjuan", officialLabel: "S JUAN", fullName: "Colegio San Juan de Las Condes", slug: "san-juan", logoPath: "/teams/san-juan.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "scuola", officialLabel: "SCUOLA", fullName: "Scuola Italiana Vittorio Montiglio", slug: "scuola", logoPath: "/teams/scuola.png", branches: ["femenina"], categories: ["mini", "infantil", "superior"], verified: true },
  { id: "sek", officialLabel: "SEK", fullName: "Colegio Internacional SEK", slug: "sek", logoPath: "/teams/sek.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "siao", officialLabel: "SIAO", fullName: "Colegio San Ignacio Alonso de Ovalle", slug: "siao", logoPath: "/teams/siao.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "sieb", officialLabel: "SIEB", fullName: "Colegio San Ignacio El Bosque", slug: "san-ignacio-el-bosque", logoPath: "/teams/san-ignacio-el-bosque.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "sscca", officialLabel: "SSCC ALAMEDA", fullName: "Colegio de los Sagrados Corazones de Alameda", slug: "sscc-alameda", logoPath: "/teams/sscc-alameda.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "stacruz", officialLabel: "STA CRUZ", fullName: "Colegio Santa Cruz de Chicureo", slug: "santa-cruz", logoPath: "/teams/santa-cruz.png", branches: ["femenina", "masculina"], categories: ["mini", "infantil", "intermedia", "superior"], verified: true },
  { id: "suizo", officialLabel: "SUIZO", fullName: "Colegio Suizo de Santiago", slug: "suizo", logoPath: "/teams/suizo.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "trewhelas", officialLabel: "TREWHELAS", fullName: "Trewhela’s School", slug: "trewhelas", logoPath: "/teams/trewhelas.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "usalvador", officialLabel: "U SALVADOR", fullName: "Colegio Universitario del Salvador", slug: "universitario-salvador", logoPath: "/teams/universitario-salvador.png", branches: ["femenina"], categories: ["mini", "infantil"], verified: true },
  { id: "vdivino", officialLabel: "V DIVINO", fullName: "Colegio del Verbo Divino", slug: "verbo-divino", logoPath: "/teams/verbo-divino.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "vdivinoch", officialLabel: "V DIVINO CH", fullName: "Colegio del Verbo Divino de Chicureo", slug: "verbo-divino-chicureo", logoPath: "/teams/verbo-divino-chicureo.png", branches: ["masculina"], categories: ["intermedia", "superior"], verified: true },
  { id: "vmaria", officialLabel: "V MARIA", fullName: "Villa María Academy", slug: "villa-maria", logoPath: "/teams/villa-maria.png", branches: ["femenina"], categories: ["mini", "infantil", "superior"], verified: true },
];

const team = (schoolId: string, branch: Team["branch"], category: Team["category"]): Team => ({
  id: `${schoolId}-${branch}-${category}`,
  schoolId,
  seasonId: currentSeason.id,
  branch,
  category,
});

export const teams: Team[] = [
  team("alem", "femenina", "superior"), team("green", "femenina", "superior"),
  team("sieb", "femenina", "superior"), team("sjuan", "femenina", "superior"),
  team("vmaria", "femenina", "superior"), team("mision", "femenina", "superior"),
  team("lincoln", "masculina", "superior"), team("manq", "masculina", "superior"),
  team("sieb", "masculina", "superior"), team("alem", "masculina", "superior"),
];

export const matches: Match[] = [
  { id: "demo-fs-01", seasonId: currentSeason.id, branch: "femenina", category: "superior", round: 1, dateTime: "2026-08-03T16:30:00-04:00", venue: "Gimnasio por confirmar", homeTeamId: "alem-femenina-superior", awayTeamId: "green-femenina-superior", status: "played", homeScore: 58, awayScore: 46, dataStatus: "demo" },
  { id: "demo-fs-02", seasonId: currentSeason.id, branch: "femenina", category: "superior", round: 1, dateTime: "2026-08-03T17:45:00-04:00", venue: "Gimnasio por confirmar", homeTeamId: "sieb-femenina-superior", awayTeamId: "sjuan-femenina-superior", status: "played", homeScore: 41, awayScore: 52, dataStatus: "demo" },
  { id: "demo-fs-03", seasonId: currentSeason.id, branch: "femenina", category: "superior", round: 1, dateTime: "2026-08-04T16:00:00-04:00", venue: "Gimnasio por confirmar", homeTeamId: "vmaria-femenina-superior", awayTeamId: "mision-femenina-superior", status: "played", homeScore: 37, awayScore: 44, dataStatus: "demo" },
  { id: "demo-fs-04", seasonId: currentSeason.id, branch: "femenina", category: "superior", round: 2, dateTime: "2026-08-17T16:30:00-04:00", venue: "Colegio Alemán", homeTeamId: "alem-femenina-superior", awayTeamId: "sieb-femenina-superior", status: "scheduled", dataStatus: "demo" },
  { id: "demo-fs-05", seasonId: currentSeason.id, branch: "femenina", category: "superior", round: 2, dateTime: "2026-08-17T17:45:00-04:00", venue: "Colegio San Juan", homeTeamId: "sjuan-femenina-superior", awayTeamId: "vmaria-femenina-superior", status: "scheduled", dataStatus: "demo" },
  { id: "demo-ms-01", seasonId: currentSeason.id, branch: "masculina", category: "superior", round: 1, dateTime: "2026-08-05T16:30:00-04:00", venue: "Gimnasio por confirmar", homeTeamId: "lincoln-masculina-superior", awayTeamId: "manq-masculina-superior", status: "played", homeScore: 67, awayScore: 55, dataStatus: "demo" },
  { id: "demo-ms-02", seasonId: currentSeason.id, branch: "masculina", category: "superior", round: 1, dateTime: "2026-08-05T17:45:00-04:00", venue: "Gimnasio por confirmar", homeTeamId: "sieb-masculina-superior", awayTeamId: "alem-masculina-superior", status: "played", homeScore: 49, awayScore: 63, dataStatus: "demo" },
  { id: "demo-ms-03", seasonId: currentSeason.id, branch: "masculina", category: "superior", round: 2, dateTime: "2026-08-18T16:30:00-04:00", venue: "Lincoln College", homeTeamId: "lincoln-masculina-superior", awayTeamId: "sieb-masculina-superior", status: "scheduled", dataStatus: "demo" },
  { id: "demo-ms-04", seasonId: currentSeason.id, branch: "masculina", category: "superior", round: 2, dateTime: "2026-08-18T17:45:00-04:00", venue: "SS.CC. Manquehue", homeTeamId: "manq-masculina-superior", awayTeamId: "alem-masculina-superior", status: "scheduled", dataStatus: "demo" },
];
