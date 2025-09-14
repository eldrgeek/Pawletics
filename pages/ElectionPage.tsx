
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Calendar, Info, Vote as VoteIcon, BarChart2 } from 'lucide-react';
import type { Election, ElectionResult, User } from '../types';
import { electionService } from '../services/electionService';
import RankedChoiceVoter from '../components/RankedChoiceVoter';
import ResultsDisplay from '../components/ResultsDisplay';

const ElectionPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [election, setElection] = useState<Election | null>(null);
    const [results, setResults] = useState<ElectionResult | null>(null);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [hasVoted, setHasVoted] = useState(false);
    const [activeTab, setActiveTab] = useState<'vote' | 'results'>('vote');

    useEffect(() => {
        if (id) {
            const foundElection = electionService.getElectionById(id);
            setElection(foundElection || null);
            const user = electionService.getCurrentUser();
            setCurrentUser(user);
            if(foundElection && user){
                setHasVoted(electionService.hasUserVoted(foundElection.id, user.id));
            }

            if (foundElection?.status === 'completed') {
                setResults(electionService.getElectionResults(id));
                setActiveTab('results');
            } else {
                setActiveTab('vote');
            }
        }
    }, [id]);
    
    const handleVoteSubmit = async (rankings: string[]) => {
        if (!id || !currentUser) return;
        try {
            await electionService.submitVote({ electionId: id, rankings });
            toast.success("Your vote has been cast!");
            setHasVoted(true);
            // In a real-time app, results would update automatically. Here we'll just switch tabs.
            if(election?.status === 'completed') {
                setResults(electionService.getElectionResults(id));
            }
        } catch (error) {
            toast.error((error as Error).message || "Failed to submit vote.");
        }
    };
    
    const electionStatusChip = useMemo(() => {
        if (!election) return null;
        const baseClasses = "text-sm font-semibold mr-2 px-2.5 py-0.5 rounded-full";
        switch (election.status) {
            case 'active': return <span className={`${baseClasses} bg-green-100 text-green-800`}>Active</span>;
            case 'completed': return <span className={`${baseClasses} bg-red-100 text-red-800`}>Completed</span>;
            case 'upcoming': return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>Upcoming</span>;
        }
    }, [election]);

    if (!election) {
        return id ? <p>Loading election...</p> : <Navigate to="/" />;
    }

    return (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
            <header className="mb-8">
                <div className="flex items-center mb-2">
                    {electionStatusChip}
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">{election.title}</h1>
                </div>
                <div className="flex flex-wrap items-center text-slate-500 text-sm space-x-4">
                    <div className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> Ends: {new Date(election.endDate).toLocaleDateString()}</div>
                    <div className="flex items-center"><Info className="w-4 h-4 mr-1.5" /> {election.candidates.length} candidates</div>
                </div>
                <p className="text-slate-600 mt-4 max-w-3xl">{election.description}</p>
            </header>

            <div className="border-b border-slate-200 mb-6">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab('vote')}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${
                            activeTab === 'vote'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                        }`}
                    >
                        <VoteIcon className="inline-block mr-2 h-5 w-5"/> Vote
                    </button>
                    <button
                        onClick={() => {
                            if (election.status === 'completed' || hasVoted) {
                                setResults(electionService.getElectionResults(election.id));
                                setActiveTab('results');
                            } else {
                                toast.error("Results are available after the election is complete, or after you vote.");
                            }
                        }}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${
                            activeTab === 'results'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                        }`}
                    >
                        <BarChart2 className="inline-block mr-2 h-5 w-5"/> Results
                    </button>
                </nav>
            </div>

            <div>
                {activeTab === 'vote' && (
                    <RankedChoiceVoter
                        election={election}
                        hasVoted={hasVoted}
                        onSubmit={handleVoteSubmit}
                    />
                )}
                {activeTab === 'results' && results && (
                    <ResultsDisplay results={results} candidates={election.candidates} />
                )}
            </div>
        </div>
    );
};

export default ElectionPage;
