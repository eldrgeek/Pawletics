
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Election, User, Vote } from '../types';
import { electionService } from '../services/electionService';
import ElectionCard from '../components/ElectionCard';

const DashboardPage: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [myElections, setMyElections] = useState<Election[]>([]);
    const [votedElections, setVotedElections] = useState<Election[]>([]);
    const [myVotes, setMyVotes] = useState<Vote[]>([]);

    useEffect(() => {
        const user = electionService.getCurrentUser();
        setCurrentUser(user);
        
        const allElections = electionService.getElections();
        setMyElections(allElections.filter(e => e.creatorId === user.id));

        const userVotes = electionService.getUserVotes(user.id);
        setMyVotes(userVotes);
        
        const votedIn = allElections.filter(e => userVotes.some(v => v.electionId === e.id));
        setVotedElections(votedIn);
    }, []);

    const chartData = myElections.map(election => ({
        name: election.title.length > 20 ? election.title.substring(0, 20) + '...' : election.title,
        votes: electionService.getVotesForElection(election.id).length,
    }));

    if (!currentUser) return <p>Loading...</p>;

    return (
        <div className="space-y-10">
            <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border">
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-16 h-16 rounded-full" />
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Welcome back, {currentUser.name}!</h1>
                    <p className="text-slate-500">{currentUser.email}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">My Created Elections Analytics</h2>
                {myElections.length > 0 ? (
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="votes" fill="#4f46e5" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                   <p className="text-slate-500 italic">You haven't created any elections yet. <Link to="/create" className="text-indigo-600 hover:underline">Create one now!</Link></p>
                )}
            </div>

            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">My Created Elections</h2>
                {myElections.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {myElections.map(election => <ElectionCard key={election.id} election={election} />)}
                    </div>
                ) : (
                    <p className="text-slate-500 italic">You haven't created any elections.</p>
                )}
            </div>

            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Elections I've Voted In</h2>
                 {votedElections.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {votedElections.map(election => <ElectionCard key={election.id} election={election} />)}
                    </div>
                ) : (
                    <p className="text-slate-500 italic">You haven't voted in any elections yet.</p>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;
