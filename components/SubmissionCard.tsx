import React from 'react';
import { Submission } from '../types';
import FileIcon from './icons/FileIcon';

interface SubmissionCardProps {
    submission: Submission;
}

const SubmissionCard: React.FC<SubmissionCardProps> = ({ submission }) => {
    const formatDate = (date: Date) => {
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
        const diffInDays = Math.floor(diffInSeconds / 86400);

        if (diffInDays === 0) return 'Today';
        if (diffInDays === 1) return 'Yesterday';
        if (diffInDays < 7) return `${diffInDays} days ago`;
        
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        }).format(date);
    };

    return (
        <div className="bg-slate-800/70 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-900/50 border border-slate-700/50 group">
            <div className="h-1.5 bg-blue-500 group-hover:bg-blue-400 transition-colors duration-300" />
            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-slate-100 leading-tight pr-4">{submission.title}</h3>
                    <div className="text-xs font-semibold text-slate-400 whitespace-nowrap bg-slate-700 px-2 py-1 rounded-full">
                        {formatDate(submission.submittedAt)}
                    </div>
                </div>
                <p className="text-slate-300 mb-4 h-20 overflow-y-auto text-sm leading-relaxed">
                    {submission.description || <span className="text-slate-500 italic">No description provided.</span>}
                </p>
                {submission.file && (
                    <a 
                      href={submission.file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-slate-700/70 p-3 rounded-lg flex items-center gap-3 border border-slate-600/80 hover:bg-slate-700/90 hover:border-slate-500 transition-colors duration-200"
                    >
                        <FileIcon className="w-6 h-6 text-blue-400 flex-shrink-0" />
                        <div className="overflow-hidden">
                          <span className="text-sm font-medium text-slate-200 block truncate" title={submission.file.name}>{submission.file.name}</span>
                          <span className="text-xs text-slate-400 block">{submission.file.type}</span>
                        </div>
                    </a>
                )}
            </div>
        </div>
    );
};

export default SubmissionCard;