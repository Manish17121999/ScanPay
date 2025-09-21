import React, { useState } from 'react';
import { UserData } from '../App';
import FaceScanner from './FaceScanner';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface RegistrationFlowProps {
    onComplete: (userData: UserData) => void;
    onBack: () => void;
}

type Step = 'start' | 'scan' | 'details';

const RegistrationFlow: React.FC<RegistrationFlowProps> = ({ onComplete, onBack }) => {
    const [step, setStep] = useState<Step>('start');
    const [formData, setFormData] = useState({ name: '', upiId: '' });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmitDetails = (e: React.FormEvent) => {
        e.preventDefault();
        const newUser: UserData = {
            name: formData.name,
            upiId: formData.upiId,
            bankName: 'Digital Trust Bank',
            accountLastFour: String(Math.floor(1000 + Math.random() * 9000)),
            avatarUrl: `https://i.pravatar.cc/150?u=${formData.upiId}`,
        };
        onComplete(newUser);
    };

    if (step === 'scan') {
        return <FaceScanner onSuccess={() => setStep('details')} onCancel={() => setStep('start')} />;
    }

    if (step === 'details') {
        return (
            <div className="flex flex-col p-6 bg-dark-card rounded-2xl shadow-2xl animate-fade-in">
                 <div className="flex items-center mb-4">
                    <button onClick={() => setStep('start')} className="text-dark-text-secondary hover:text-white transition-colors">
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    <h2 className="text-2xl font-bold text-white text-center flex-grow">Link your UPI ID</h2>
                </div>
                <p className="text-dark-text-secondary text-center mb-6">Your face has been successfully scanned. Now, link it to your UPI ID.</p>
                <form onSubmit={handleSubmitDetails} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Full Name"
                        required
                        className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border-2 border-gray-600 focus:border-brand-blue focus:outline-none"
                    />
                     <input
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        placeholder="yourname@bank"
                        required
                        className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border-2 border-gray-600 focus:border-brand-blue focus:outline-none"
                    />
                    <button type="submit" className="w-full py-3 bg-brand-blue text-white font-bold rounded-lg hover:bg-brand-blue-light transition-colors">
                        Complete Registration
                    </button>
                </form>
            </div>
        );
    }
    
    return (
        <div className="flex flex-col items-center p-8 bg-dark-card rounded-2xl shadow-2xl animate-fade-in text-center">
             <div className="w-full flex justify-start mb-4">
                <button onClick={onBack} className="text-dark-text-secondary hover:text-white transition-colors">
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Register for Face Pay</h2>
            <p className="text-dark-text-secondary mb-8">Link your face to your UPI ID for secure, one-tap payments.</p>
            <button onClick={() => setStep('scan')} className="w-full py-4 bg-brand-blue text-white font-bold rounded-lg hover:bg-brand-blue-light transition-colors">
                Scan Your Face
            </button>
        </div>
    );
};

export default RegistrationFlow;
