
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import type { Election } from '../types';
import { electionService } from '../services/electionService';
import ElectionCard from '../components/ElectionCard';

const HomePage: React.FC = () => {
    const [elections, setElections] = useState<Election[]>([]);

    useEffect(() => {
        setElections(electionService.getElections());
    }, []);

    const activeElections = elections.filter(e => e.status === 'active');
    const upcomingElections = elections.filter(e => e.status === 'upcoming');
    const completedElections = elections.filter(e => e.status === 'completed');

    return (
        <div className="space-y-12">
            <div className="text-center bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-slate-200">
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-4">
                    Welcome to <span className="text-indigo-600">Pawletics.org</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg text-slate-600 mb-8">
                    The home of grassroots, humorous pet politics. Create or vote in elections for the Mayor of the Dog Park, the Neighborhood Watch Cat, and more!
                </p>
                <Link
                    to="/create"
                    className="inline-flex items-center justify-center bg-indigo-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-md hover:bg-indigo-700 transition-transform transform hover:scale-105"
                >
                    <PlusCircle className="mr-3 h-6 w-6" />
                    Create a New Election
                </Link>
            </div>

            <section>
                <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">Active Elections</h2>
                {activeElections.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {activeElections.map(election => (
                            <ElectionCard key={election.id} election={election} />
                        ))}
                    </div>
                ) : (
                    <p className="text-slate-500 italic">No active elections at the moment. Why not create one?</p>
                )}
            </section>
            
            <section>
                <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">Upcoming Elections</h2>
                {upcomingElections.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {upcomingElections.map(election => (
                            <ElectionCard key={election.id} election={election} />
                        ))}
                    </div>
                ) : (
                    <p className="text-slate-500 italic">No upcoming elections scheduled.</p>
                )}
            </section>

            <section>
                <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">Completed Elections</h2>
                {completedElections.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {completedElections.map(election => (
                            <ElectionCard key={election.id} election={election} />
                        ))}
                    </div>
                ) : (
                    <p className="text-slate-500 italic">No elections have been completed yet.</p>
                )}
            </section>
        </div>
    );
};

export default HomePage;
