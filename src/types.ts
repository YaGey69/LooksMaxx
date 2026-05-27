export type ScreenType = 'HOME' | 'SCANNER' | 'LEADERBOARD' | 'FEMBOY';

export interface FacialMetrics {
  jawlineDefinition: number; // percentage
  canthalTilt: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  midfaceRatio: number; // multiplier e.g. 0.98
  symmetry: number; // score e.g. 9.2
  jawAngle: number; // degrees e.g. 108
  eyeSpacing: string; // "Perfect" | "Good" | etc
  philtrum: string; // "Ideal" | etc
  browRidge: string; // "Defined" | etc
  skinTexture: string; // "Elite" | etc
}

export interface ScanResult {
  score: number; // out of 10
  status: 'GIGACHAD' | 'CHAD' | 'COPE' | 'GIGACHAD PRIME';
  metrics: FacialMetrics;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  tier: string;
  date: string;
  avatarUrl: string;
}
