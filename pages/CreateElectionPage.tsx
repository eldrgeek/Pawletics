
import React from 'react';
import CreateElectionWizard from '../components/CreateElectionWizard';

const CreateElectionPage: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-slate-800">Create a New Election</h1>
                <p className="text-lg text-slate-600 mt-2">Let's get your pet's political career started!</p>
            </div>
            <div className="max-w-4xl mx-auto">
                <CreateElectionWizard />
            </div>
        </div>
    );
};

export default CreateElectionPage;
