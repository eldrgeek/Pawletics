
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { PawPrint, Menu, X } from 'lucide-react';
import { useStore } from '../store/useStore';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const currentUser = useStore(state => state.currentUser);

    const navLinkClasses = "text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2 rounded-md text-md font-medium";
    const activeNavLinkClasses = "text-indigo-600 bg-indigo-50";

    const navLinks = (
        <>
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} end>Home</NavLink>
            <NavLink to="/create" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>Create Election</NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>Dashboard</NavLink>
        </>
    );

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <NavLink to="/" className="flex items-center space-x-2 text-2xl font-bold text-slate-800">
                            <PawPrint className="h-8 w-8 text-indigo-600" />
                            <span>Pawletics.org</span>
                        </NavLink>
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        <nav className="flex items-center space-x-1">
                            {navLinks}
                        </nav>
                        <img className="h-10 w-10 rounded-full" src={currentUser.avatarUrl} alt="User avatar" />
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks}
                    </div>
                    <div className="pt-4 pb-3 border-t border-slate-200">
                        <div className="flex items-center px-5">
                            <div className="flex-shrink-0">
                                <img className="h-10 w-10 rounded-full" src={currentUser.avatarUrl} alt="" />
                            </div>
                            <div className="ml-3">
                                <div className="text-base font-medium text-slate-800">{currentUser.name}</div>
                                <div className="text-sm font-medium text-slate-500">{currentUser.email}</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
