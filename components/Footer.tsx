
import React from 'react';
import { PawPrint, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-slate-200">
            <div className="container mx-auto py-8 px-4">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-2">
                        <PawPrint className="h-6 w-6 text-indigo-600" />
                        <span className="font-bold text-slate-700">Pawletics.org</span>
                    </div>
                    <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} Pawletics.org. All rights reserved.</p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors"><Twitter /></a>
                        <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors"><Facebook /></a>
                        <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors"><Instagram /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
