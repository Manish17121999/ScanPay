import React from 'react';
import { Transaction } from '../types';
import { UserData } from '../App';
import TransactionHistory from './TransactionHistory';
import { CameraIcon } from './icons/CameraIcon';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface UserDashboardProps {
    user: UserData;
    transactions: Transaction[];
    onStartPayment: () => void;
    onBack: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, transactions, onStartPayment, onBack }) => {
    
    return (
        <div className="flex flex-col p-6 bg-dark-card rounded-2xl shadow-2xl animate-fade-in w-full space-y-6">
            <div className="flex items-center justify-between">
                <button onClick={onBack} className="text-dark-text-secondary hover:text-white transition-colors">
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
                <h2 className="text-2xl font-bold text-white">Your Profile</h2>
                <div className="w-6"></div>
            </div>

            <div className="flex flex-col items-center bg-gray-700 p-4 rounded-xl">
                <img src={user.avatarUrl} alt={user.name} className="w-20 h-20 rounded-full mb-3 border-4 border-brand-blue" />
                <p className="font-semibold text-lg text-white">{user.name}</p>
                <p className="text-sm text-brand-blue-light font-mono">{user.upiId}</p>
                <p className="text-sm text-dark-text-secondary mt-1">{user.bankName} (•••• {user.accountLastFour})</p>
            </div>

            <button
                onClick={onStartPayment}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-brand-blue-light focus:outline-none focus:ring-4 focus:ring-brand-blue-light focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
            >
                <CameraIcon className="w-6 h-6" />
                <span>Scan to Pay</span>
            </button>
            
            <TransactionHistory transactions={transactions} perspective="user" />
        </div>
    );
};

export default UserDashboard;
