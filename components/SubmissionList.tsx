import React from 'react';
import { Submission } from '../types';
import SubmissionCard from './SubmissionCard';

interface SubmissionListProps {
    submissions: Submission[];
}

const SubmissionList: React.FC<SubmissionListProps> = ({ submissions }) => {
    if (submissions.length === 0) {
        return (
            <div className="text-center py-20 px-6 bg-slate-800/60 rounded-xl border-2 border-dashed border-slate-700">
                <svg className="mx-auto h-16 w-16 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <h3 className="mt-4 text-lg font-semibold text-slate-200">No Submissions Yet</h3>
                <p className="mt-2 text-sm text-slate-400">Click on "New Submission" to upload your first task.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {submissions.map((submission) => (
                <SubmissionCard key={submission.id} submission={submission} />
            ))}
        </div>
    );
};

export default SubmissionList;