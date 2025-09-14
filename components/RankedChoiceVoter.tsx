
import React, { useState } from 'react';
import type { Election, Candidate } from '../types';
import { CheckCircle, Info } from 'lucide-react';

interface RankedChoiceVoterProps {
    election: Election;
    hasVoted: boolean;
    onSubmit: (rankings: string[]) => void;
}

const RankedChoiceVoter: React.FC<RankedChoiceVoterProps> = ({ election, hasVoted, onSubmit }) => {
    const [rankedCandidates, setRankedCandidates] = useState<Candidate[]>([]);

    const handleSelectCandidate = (candidate: Candidate) => {
        if (rankedCandidates.find(c => c.id === candidate.id)) {
            // Deselect and remove from list
            setRankedCandidates(rankedCandidates.filter(c => c.id !== candidate.id));
        } else {
            // Add to list
            setRankedCandidates([...rankedCandidates, candidate]);
        }
    };

    const handleSubmit = () => {
        const rankings = rankedCandidates.map(c => c.id);
        onSubmit(rankings);
    };
    
    if (election.status !== 'active') {
        return (
            <div className="text-center p-8 bg-slate-100 rounded-lg">
                <Info className="mx-auto h-12 w-12 text-slate-400" />
                <h3 className="mt-2 text-lg font-medium text-slate-800">Voting is not currently active for this election.</h3>
                <p className="mt-1 text-sm text-slate-500">
                    {election.status === 'completed' ? 'This election has ended.' : 'This election has not started yet.'}
                </p>
            </div>
        );
    }

    if (hasVoted) {
        return (
            <div className="text-center p-8 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                <h3 className="mt-2 text-lg font-medium text-green-800">Thank you for voting!</h3>
                <p className="mt-1 text-sm text-green-600">Your vote has been recorded. You can view the results once the election is complete.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Available Candidates</h3>
                <p className="text-sm text-slate-500 mb-4">Click on a candidate to add them to your ranked ballot.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {election.candidates.map(candidate => (
                        <div
                            key={candidate.id}
                            onClick={() => handleSelectCandidate(candidate)}
                            className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                                rankedCandidates.find(c => c.id === candidate.id)
                                    ? 'bg-indigo-50 border-indigo-500 opacity-50'
                                    : 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md'
                            }`}
                        >
                            <div className="flex items-center space-x-3">
                                <img src={candidate.imageUrl} alt={candidate.name} className="h-16 w-16 rounded-full object-cover" />
                                <div>
                                    <p className="font-bold text-slate-800">{candidate.name}</p>
                                    <p className="text-xs text-slate-500">{candidate.platform}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Your Ranked Ballot</h3>
                <p className="text-sm text-slate-500 mb-4">Your #1 choice is at the top. You can change your selection by clicking candidates again.</p>
                <div className="space-y-3">
                    {rankedCandidates.length > 0 ? (
                        rankedCandidates.map((candidate, index) => (
                            <div key={candidate.id} className="flex items-center p-3 bg-white rounded-md shadow-sm border">
                                <span className="text-xl font-bold text-indigo-600 w-8">{index + 1}</span>
                                <img src={candidate.imageUrl} alt={candidate.name} className="h-10 w-10 rounded-full object-cover mx-3" />
                                <p className="font-semibold text-slate-700">{candidate.name}</p>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8 text-slate-500 italic">Select candidates from the left to rank them.</div>
                    )}
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={rankedCandidates.length === 0}
                    className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
                >
                    Cast Your Vote
                </button>
            </div>
        </div>
    );
};

export default RankedChoiceVoter;
