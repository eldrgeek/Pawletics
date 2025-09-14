
import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar } from 'lucide-react';
import type { Election } from '../types';

interface ElectionCardProps {
    election: Election;
}

const ElectionCard: React.FC<ElectionCardProps> = ({ election }) => {
    const coverImage = election.candidates[0]?.imageUrl || `https://picsum.photos/seed/${election.id}/400/300`;

    const statusInfo = {
        active: { text: "Active", bg: "bg-green-100", text_color: "text-green-800" },
        upcoming: { text: "Upcoming", bg: "bg-yellow-100", text_color: "text-yellow-800" },
        completed: { text: "Completed", bg: "bg-red-100", text_color: "text-red-800" },
    };

    const currentStatus = statusInfo[election.status];

    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-slate-200 overflow-hidden flex flex-col">
            <Link to={`/election/${election.id}`} className="block">
                <img className="w-full h-48 object-cover" src={coverImage} alt={election.title} />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full ${currentStatus.bg} ${currentStatus.text_color}`}>
                        {currentStatus.text}
                    </span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 hover:text-indigo-600">
                    <Link to={`/election/${election.id}`}>{election.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm mb-4 flex-grow">
                    {election.description.substring(0, 100)}{election.description.length > 100 && '...'}
                </p>
                <div className="text-sm text-slate-500 flex justify-between border-t border-slate-100 pt-4 mt-auto">
                    <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1.5" /> {election.candidates.length} candidates
                    </div>
                    <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1.5" /> {new Date(election.endDate).toLocaleDateString()}
                    </div>
                </div>
            </div>
            <Link to={`/election/${election.id}`} className="block bg-slate-50 text-center py-3 font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors">
                {election.status === 'completed' ? 'View Results' : 'Vote Now'}
            </Link>
        </div>
    );
};

export default ElectionCard;
