import { matches, schools, teams } from "@/data/mock/league";
import type { Branch, Category, CompetitionRules, Match, School, Standing, Team } from "@/types/domain";

export const DEMO_RULES: CompetitionRules = { pointsForWin: 2, pointsForLoss: 1 };

const collator = new Intl.Collator("es-CL");

export function getSchool(id: string): School | undefined {
  return schools.find((school) => school.id === id);
}

export function getSchoolBySlug(slug: string): School | undefined {
  return schools.find((school) => school.slug === slug);
}

export function getTeam(id: string): Team | undefined {
  return teams.find((team) => team.id === id);
}

export function getTeamSchool(teamId: string): School | undefined {
  const selectedTeam = getTeam(teamId);
  return selectedTeam ? getSchool(selectedTeam.schoolId) : undefined;
}

export function getMatches(filters?: { branch?: Branch; category?: Category; status?: Match["status"]; teamId?: string }): Match[] {
  return matches
    .filter((match) => !filters?.branch || match.branch === filters.branch)
    .filter((match) => !filters?.category || match.category === filters.category)
    .filter((match) => !filters?.status || match.status === filters.status)
    .filter((match) => !filters?.teamId || match.homeTeamId === filters.teamId || match.awayTeamId === filters.teamId)
    .toSorted((a, b) => a.dateTime.localeCompare(b.dateTime));
}

export function calculateStandings(
  branch: Branch,
  category: Category,
  rules: CompetitionRules = DEMO_RULES,
): Standing[] {
  const poolTeams = teams.filter((team) => team.branch === branch && team.category === category);
  const table = new Map<string, Omit<Standing, "rank">>();

  for (const team of poolTeams) {
    table.set(team.id, { team, played: 0, wins: 0, losses: 0, pointsFor: 0, pointsAgainst: 0, differential: 0, tablePoints: 0 });
  }

  for (const match of getMatches({ branch, category, status: "played" })) {
    if (match.homeScore === undefined || match.awayScore === undefined || match.homeScore === match.awayScore) continue;
    const home = table.get(match.homeTeamId);
    const away = table.get(match.awayTeamId);
    if (!home || !away) continue;
    home.played += 1;
    away.played += 1;
    home.pointsFor += match.homeScore;
    home.pointsAgainst += match.awayScore;
    away.pointsFor += match.awayScore;
    away.pointsAgainst += match.homeScore;
    if (match.homeScore > match.awayScore) {
      home.wins += 1; away.losses += 1;
      home.tablePoints += rules.pointsForWin; away.tablePoints += rules.pointsForLoss;
    } else {
      away.wins += 1; home.losses += 1;
      away.tablePoints += rules.pointsForWin; home.tablePoints += rules.pointsForLoss;
    }
  }

  return [...table.values()]
    .map((row) => ({ ...row, differential: row.pointsFor - row.pointsAgainst }))
    .toSorted((a, b) => b.tablePoints - a.tablePoints || b.differential - a.differential || b.pointsFor - a.pointsFor || collator.compare(getSchool(a.team.schoolId)?.officialLabel ?? "", getSchool(b.team.schoolId)?.officialLabel ?? ""))
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

export function getSchoolMatches(schoolId: string): Match[] {
  const ids = new Set(teams.filter((team) => team.schoolId === schoolId).map((team) => team.id));
  return matches.filter((match) => ids.has(match.homeTeamId) || ids.has(match.awayTeamId));
}
