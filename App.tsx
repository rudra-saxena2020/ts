import React, { useState, useEffect } from 'react';
import { Submission } from './types';
import Header from './components/Header';
import SubmissionList from './components/SubmissionList';
import SubmissionForm from './components/SubmissionForm';
import ConfirmationDialog from './components/ConfirmationDialog';

const MOCK_SUBMISSIONS: Submission[] = [
    {
        id: '1',
        title: 'Project Alpha: Research Paper',
        description: 'Completed research paper on the topic of "The Impact of AI on Modern Web Development". Includes a full literature review, methodology, results, and conclusion. The paper is formatted according to APA 7th edition guidelines.',
        file: { name: 'ai_impact_research_paper.pdf', type: 'application/pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
    {
        id: '2',
        title: 'UI/UX Design Mockups for Mobile App',
        description: 'A complete set of high-fidelity mockups for the "Wanderlust" travel planning application. Designed in Figma, this submission includes wireframes, user flow diagrams, and the final polished UI designs for both iOS and Android platforms.',
        file: { name: 'wanderlust_mockups.fig', type: 'application/octet-stream', url: '#' },
        submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
        id: '3',
        title: 'History Essay: The Renaissance',
        description: 'An in-depth essay exploring the key figures and innovations of the Italian Renaissance. Focuses on the societal shifts and artistic achievements of the period.',
        submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
        id: '4',
        title: 'Backend API for E-commerce Site',
        description: 'A fully functional RESTful API built with Node.js and Express. It includes endpoints for user authentication, product management, and order processing. The database schema is designed with PostgreSQL. Postman collection is included for testing.',
        file: { name: 'ecommerce_api.zip', type: 'application/zip', url: '#' },
        submittedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
];


const App: React.FC = () => {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    useEffect(() => {
        // Simulate loading data
        setSubmissions(MOCK_SUBMISSIONS.sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime()));
    }, []);

    const handleAddSubmission = (submission: Submission) => {
        setSubmissions(prev => [submission, ...prev]);
    };

    const handleConfirmClear = () => {
        setSubmissions([]);
        setIsConfirmModalOpen(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-900 text-slate-200">
            <Header
                onNewSubmission={() => setIsModalOpen(true)}
                onClearAll={() => setIsConfirmModalOpen(true)}
                hasSubmissions={submissions.length > 0}
            />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <SubmissionList submissions={submissions} />
            </main>
            <SubmissionForm
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddSubmission={handleAddSubmission}
            />
            <ConfirmationDialog
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleConfirmClear}
                title="Clear All Submissions"
                message="Are you sure you want to delete all submissions? This action cannot be undone."
                confirmButtonText="Delete All"
            />
        </div>
    );
};

export default App;