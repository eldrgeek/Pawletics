
export interface Candidate {
  id: string;
  name: string;
  imageUrl: string;
  platform: string;
}

export interface Election {
  id: string;
  title: string;
  description: string;
  candidates: Candidate[];
  creatorId: string;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'completed';
}

export interface Vote {
  id: string;
  electionId: string;
  userId: string;
  rankings: string[]; // Array of candidate IDs in order of preference
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface RoundResult {
  round: number;
  tally: { [candidateId: string]: number };
  eliminated: string | null; // Candidate ID
  winner: string | null; // Candidate ID
  sortedTally: [string, number][];
}

export interface ElectionResult {
  winner: Candidate | null;
  rounds: RoundResult[];
  totalVotes: number;
  exhaustedVotes: number;
}
