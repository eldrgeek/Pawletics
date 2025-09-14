
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { Election, Vote, User, Candidate } from '../types';

interface AppState {
  currentUser: User;
  elections: Election[];
  votes: Vote[];
  addElection: (election: Omit<Election, 'id' | 'creatorId' | 'status'>) => Election;
  addVote: (vote: Omit<Vote, 'id' | 'userId'>) => Vote;
  updateElectionStatus: () => void;
}

const MOCK_USER: User = {
  id: 'user_1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: `https://i.pravatar.cc/150?u=user_1`
};

const MOCK_ELECTIONS: Election[] = [
  {
    id: 'somerville-mayor-2024',
    title: 'Mayor of the Somerville Dog Park',
    description: 'Electing the most pawsome mayor to represent the dogs of Somerville Park. Who will lead the pack?',
    creatorId: 'user_2',
    startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    candidates: [
      { id: 'c1', name: 'Barnaby', imageUrl: 'https://picsum.photos/seed/barnaby/400/400', platform: 'More squirrels, less mailmen.' },
      { id: 'c2', name: 'Minerva', imageUrl: 'https://picsum.photos/seed/minerva/400/400', platform: 'A water bowl on every corner.' },
      { id: 'c3', name: 'Waffles', imageUrl: 'https://picsum.photos/seed/waffles/400/400', platform: 'Free belly rubs for all constituents.' },
    ],
  },
  {
    id: 'cambridge-cat-council-2024',
    title: 'Cambridge Cat Council President',
    description: 'Which feline will reign supreme on the council? This prestigious role demands naps, cunning, and a disdain for closed doors.',
    creatorId: 'user_1',
    startDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
    candidates: [
      { id: 'c4', name: 'Chairman Meow', imageUrl: 'https://picsum.photos/seed/meow/400/400', platform: 'Naps are non-negotiable.' },
      { id: 'c5', name: 'Professor Paws', imageUrl: 'https://picsum.photos/seed/paws/400/400', platform: 'An intellectual approach to yarn distribution.' },
    ],
  },
   {
    id: 'upcoming-election-1',
    title: 'Chief Lizard of the Sunning Rock',
    description: 'Who has the best heat absorption technique?',
    creatorId: 'user_3',
    startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'upcoming',
    candidates: [
      { id: 'c6', name: 'Iggy', imageUrl: 'https://picsum.photos/seed/iggy/400/400', platform: 'Perfecting the art of the motionless bask.' },
      { id: 'c7', name: 'Geico', imageUrl: 'https://picsum.photos/seed/geico/400/400', platform: '15 minutes could save you 15% or more on car insurance.' },
    ],
  },
];

const MOCK_VOTES: Vote[] = [
    // Votes for completed election
    {id: 'v1', electionId: 'cambridge-cat-council-2024', userId: 'user_2', rankings: ['c5', 'c4']},
    {id: 'v2', electionId: 'cambridge-cat-council-2024', userId: 'user_3', rankings: ['c4']},
    {id: 'v3', electionId: 'cambridge-cat-council-2024', userId: 'user_4', rankings: ['c5', 'c4']},
    {id: 'v4', electionId: 'cambridge-cat-council-2024', userId: 'user_5', rankings: ['c5']},
    {id: 'v5', electionId: 'cambridge-cat-council-2024', userId: 'user_6', rankings: ['c4', 'c5']},
];

export const useStore = create<AppState>()(
  immer((set, get) => ({
    currentUser: MOCK_USER,
    elections: MOCK_ELECTIONS,
    votes: MOCK_VOTES,
    addElection: (electionData) => {
      const newElection: Election = {
        ...electionData,
        id: `election_${Date.now()}`,
        creatorId: get().currentUser.id,
        status: 'active', // Simplified for now
      };
      set((state) => {
        state.elections.push(newElection);
      });
      return newElection;
    },
    addVote: (voteData) => {
      const newVote: Vote = {
        ...voteData,
        id: `vote_${Date.now()}`,
        userId: get().currentUser.id,
      };
      set((state) => {
        // Prevent duplicate voting
        state.votes = state.votes.filter(v => !(v.electionId === voteData.electionId && v.userId === newVote.userId));
        state.votes.push(newVote);
      });
      return newVote;
    },
    updateElectionStatus: () => {
      set(state => {
        const now = new Date();
        state.elections.forEach(e => {
          const startDate = new Date(e.startDate);
          const endDate = new Date(e.endDate);
          if (now < startDate) {
            e.status = 'upcoming';
          } else if (now > endDate) {
            e.status = 'completed';
          } else {
            e.status = 'active';
          }
        });
      });
    }
  }))
);
