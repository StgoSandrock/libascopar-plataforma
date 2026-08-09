export type Branch = "femenina" | "masculina";
export type Category = "mini" | "infantil" | "intermedia" | "superior";
export type MatchStatus = "scheduled" | "live" | "played" | "postponed" | "cancelled";
export type DataStatus = "demo" | "verified" | "pending";

export interface Season {
  id: string;
  year: number;
  name: string;
  status: DataStatus;
}

export interface School {
  id: string;
  officialLabel: string;
  fullName: string;
  slug: string;
  logoPath: string;
  branches: Branch[];
  categories: Category[];
  verified: boolean;
}

export interface Team {
  id: string;
  schoolId: string;
  seasonId: string;
  branch: Branch;
  category: Category;
}

export interface Match {
  id: string;
  seasonId: string;
  branch: Branch;
  category: Category;
  round: number;
  dateTime: string;
  venue: string;
  homeTeamId: string;
  awayTeamId: string;
  status: MatchStatus;
  homeScore?: number;
  awayScore?: number;
  dataStatus: DataStatus;
}

export interface Standing {
  team: Team;
  rank: number;
  played: number;
  wins: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
  differential: number;
  tablePoints: number;
}

export interface CompetitionRules {
  pointsForWin: number;
  pointsForLoss: number;
}
