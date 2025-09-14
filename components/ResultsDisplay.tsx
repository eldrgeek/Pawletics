
import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, TrendingUp, UserX, Users } from 'lucide-react';
import type { ElectionResult, Candidate } from '../types';

interface ResultsDisplayProps {
    results: ElectionResult;
    candidates: Candidate[];
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, candidates }) => {

    useEffect(() => {
        if (results.winner) {
            confetti({
                particleCount: 150,
                spread: 180,
                origin: { y: 0.6 }
            });
        }
    }, [results.winner]);

    const getCandidate = (id: string) => candidates.find(c => c.id === id);

    if (!results || results.totalVotes === 0) {
        return <p className="text-center text-slate-500">No results to display yet.</p>;
    }
    
    const { winner, rounds, totalVotes, exhaustedVotes } = results;

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-8 rounded-2xl text-center shadow-lg">
                <Award className="mx-auto h-16 w-16 mb-4 opacity-80" />
                <h2 className="text-2xl font-bold">And the winner is...</h2>
                {winner ? (
                     <>
                        <h3 className="text-5xl font-extrabold my-2">{winner.name}!</h3>
                        <img src={winner.imageUrl} alt={winner.name} className="mx-auto h-32 w-32 rounded-full object-cover my-4 border-4 border-white/50 shadow-xl"/>
                        <p className="text-indigo-200">"{winner.platform}"</p>
                    </>
                ) : (
                    <h3 className="text-4xl font-extrabold my-2">It's a tie or inconclusive!</h3>
                )}
                <div className="mt-6 text-sm flex justify-center space-x-6">
                    <span><Users className="inline h-4 w-4 mr-1"/>{totalVotes} Total Votes</span>
                    <span><UserX className="inline h-4 w-4 mr-1"/>{exhaustedVotes} Exhausted Votes</span>
                    <span><TrendingUp className="inline h-4 w-4 mr-1"/>{rounds.length} Rounds</span>
                </div>
            </div>

            <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Round-by-Round Breakdown</h3>
                <div className="space-y-6">
                    {rounds.map((round, index) => (
                        <div key={round.round} className="bg-white p-6 rounded-lg border border-slate-200">
                            <h4 className="text-xl font-bold text-indigo-700">Round {round.round}</h4>
                            <div className="mt-4 space-y-3">
                                {round.sortedTally.map(([candidateId, count]) => {
                                    const candidate = getCandidate(candidateId);
                                    const totalValidVotes = Object.values(round.tally).reduce((a, b) => a + b, 0);
                                    const percentage = totalValidVotes > 0 ? ((count / totalValidVotes) * 100).toFixed(1) : 0;
                                    return (
                                        <div key={candidateId}>
                                            <div className="flex justify-between items-center mb-1 text-sm">
                                                <span className="font-semibold text-slate-700">{candidate?.name}</span>
                                                <span className="text-slate-500">{count} votes ({percentage}%)</span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-2.5">
                                                <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            {round.eliminated && (
                                <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-md flex items-center">
                                    <UserX className="w-5 h-5 mr-2" />
                                    <span className="font-semibold">Eliminated: {getCandidate(round.eliminated)?.name}</span>
                                </div>
                            )}
                             {round.winner && index === rounds.length - 1 && (
                                <div className="mt-4 p-3 bg-green-50 text-green-700 text-sm rounded-md flex items-center">
                                    <Award className="w-5 h-5 mr-2" />
                                    <span className="font-semibold">Winner Declared: {getCandidate(round.winner)?.name}</span> (reached majority)
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ResultsDisplay;
