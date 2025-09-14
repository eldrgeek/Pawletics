
import { useStore } from '../store/useStore';
import type { Election, Vote, User } from '../types';
import { calculateRankedChoiceWinner } from '../utils/rankedChoiceVoting';

// This service mimics a backend API, but uses Zustand as its data source.

export const electionService = {
  getCurrentUser: (): User => {
    return useStore.getState().currentUser;
  },

  getElections: (): Election[] => {
    useStore.getState().updateElectionStatus(); // Ensure statuses are up-to-date
    return useStore.getState().elections;
  },

  getElectionById: (id: string): Election | undefined => {
    useStore.getState().updateElectionStatus();
    return useStore.getState().elections.find(e => e.id === id);
  },

  createElection: (electionData: Omit<Election, 'id' | 'creatorId' | 'status'>): Promise<Election> => {
    return new Promise((resolve) => {
      setTimeout(() => { // Simulate network delay
        const newElection = useStore.getState().addElection(electionData);
        resolve(newElection);
      }, 500);
    });
  },

  submitVote: (voteData: Omit<Vote, 'id' | 'userId'>): Promise<Vote> => {
     return new Promise((resolve, reject) => {
      const election = electionService.getElectionById(voteData.electionId);
      if (election?.status !== 'active') {
        reject(new Error("Voting is not active for this election."));
        return;
      }
      setTimeout(() => {
        const newVote = useStore.getState().addVote(voteData);
        resolve(newVote);
      }, 300);
    });
  },

  getUserVotes: (userId: string): Vote[] => {
      return useStore.getState().votes.filter(v => v.userId === userId);
  },

  getVotesForElection: (electionId: string): Vote[] => {
      return useStore.getState().votes.filter(v => v.electionId === electionId);
  },
  
  hasUserVoted: (electionId: string, userId: string): boolean => {
    const votes = useStore.getState().votes;
    return votes.some(v => v.electionId === electionId && v.userId === userId);
  },

  getElectionResults: (electionId: string) => {
    const election = electionService.getElectionById(electionId);
    if (!election) {
      throw new Error("Election not found");
    }
    const votes = electionService.getVotesForElection(electionId);
    return calculateRankedChoiceWinner(election.candidates, votes);
  }
};
