
import type { Candidate, Vote, ElectionResult, RoundResult } from '../types';

export const calculateRankedChoiceWinner = (candidates: Candidate[], votes: Vote[]): ElectionResult => {
    if (votes.length === 0) {
        return { winner: null, rounds: [], totalVotes: 0, exhaustedVotes: 0 };
    }

    const candidateIds = candidates.map(c => c.id);
    let currentVotes = JSON.parse(JSON.stringify(votes.map(v => v.rankings)));
    const rounds: RoundResult[] = [];
    let round = 1;

    while(true) {
        const tally: { [candidateId: string]: number } = {};
        candidateIds.forEach(id => { tally[id] = 0; });

        currentVotes.forEach((ballot: string[]) => {
            if (ballot.length > 0) {
                tally[ballot[0]] = (tally[ballot[0]] || 0) + 1;
            }
        });
        
        const sortedTally = Object.entries(tally).sort((a, b) => b[1] - a[1]);
        const validVotesCount = currentVotes.filter((b: string[]) => b.length > 0).length;

        // Check for winner
        const winnerEntry = sortedTally.find(entry => entry[1] > validVotesCount / 2);
        if (winnerEntry) {
            const winnerId = winnerEntry[0];
            rounds.push({ round, tally, eliminated: null, winner: winnerId, sortedTally });
            const winnerCandidate = candidates.find(c => c.id === winnerId) || null;
            const exhaustedVotes = votes.length - currentVotes.map((ballot: string[]) => ballot.length > 0 ? 1:0).reduce((a:number, b:number) => a+b, 0);
            return { winner: winnerCandidate, rounds, totalVotes: votes.length, exhaustedVotes };
        }

        // Check for tie or no more candidates to eliminate
        if (sortedTally.length <= 2) {
             const winnerId = sortedTally[0][0];
             rounds.push({ round, tally, eliminated: null, winner: winnerId, sortedTally });
             const winnerCandidate = candidates.find(c => c.id === winnerId) || null;
             const exhaustedVotes = votes.length - currentVotes.map((ballot: string[]) => ballot.length > 0 ? 1:0).reduce((a:number, b:number) => a+b, 0);
             return { winner: winnerCandidate, rounds, totalVotes: votes.length, exhaustedVotes };
        }

        const minVotes = Math.min(...sortedTally.map(entry => entry[1]));
        const toEliminate = sortedTally.filter(entry => entry[1] === minVotes).map(entry => entry[0]);
        const eliminatedId = toEliminate[0]; // Simple tie-breaking: eliminate first one in sorted list

        rounds.push({ round, tally, eliminated: eliminatedId, winner: null, sortedTally });

        // Redistribute votes
        currentVotes = currentVotes.map((ballot: string[]) => {
            if (ballot[0] === eliminatedId) {
                return ballot.slice(1);
            }
            return ballot;
        });

        candidateIds.splice(candidateIds.indexOf(eliminatedId), 1);
        round++;
        
        if (round > candidates.length + 2) { // Safety break
             const winnerId = sortedTally[0][0];
             const winnerCandidate = candidates.find(c => c.id === winnerId) || null;
             const exhaustedVotes = votes.length - currentVotes.map((ballot: string[]) => ballot.length > 0 ? 1:0).reduce((a:number, b:number) => a+b, 0);
             return { winner: winnerCandidate, rounds, totalVotes: votes.length, exhaustedVotes };
        }
    }
};
