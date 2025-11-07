import React from 'react';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';

interface HeaderProps {
    onNewSubmission: () => void;
    onClearAll: () => void;
    hasSubmissions: boolean;
}

const Header: React.FC<HeaderProps> = ({ onNewSubmission, onClearAll, hasSubmissions }) => {
    return (
        <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Task Submission Portal
                </h1>
                <div className="flex items-center gap-3">
                    <button
                        onClick={onClearAll}
                        disabled={!hasSubmissions}
                        className="flex items-center gap-2 bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-all duration-200 disabled:bg-rose-500/50 disabled:cursor-not-allowed disabled:shadow-none"
                        aria-label="Clear all submissions"
                    >
                        <TrashIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">Clear All</span>
                    </button>
                    <button
                        onClick={onNewSubmission}
                        className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-all duration-200"
                    >
                        <PlusIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">New Submission</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;