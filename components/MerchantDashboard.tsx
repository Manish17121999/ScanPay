import React from 'react';
import { Transaction } from '../types';
import { UserData } from '../App';
import TransactionHistory from './TransactionHistory';
import { CameraIcon } from './icons/CameraIcon';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface MerchantDashboardProps {
    merchant: UserData;
    transactions: Transaction[];
    onStartPayment: () => void;
    onBack: () => void;
}

const MerchantDashboard: React.FC<MerchantDashboardProps> = ({ merchant, transactions, onStartPayment, onBack }) => {
    const lastTransaction = transactions.find(t => t.type === 'credit');

    return (
        <div className="flex flex-col p-6 bg-dark-card rounded-2xl shadow-2xl animate-fade-in w-full space-y-6">
            <div className="flex items-center justify-between">
                 <button onClick={onBack} className="text-dark-text-secondary hover:text-white transition-colors">
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
                <h2 className="text-2xl font-bold text-white text-center">{merchant.name}</h2>
                <div className="w-6"></div>
            </div>

            <div className="bg-gray-700 p-4 rounded-xl text-center">
                <p className="text-dark-text-secondary text-sm">Last Transaction</p>
                {lastTransaction ? (
                    <>
                        <p className={`text-3xl font-bold ${lastTransaction.status === 'success' ? 'text-brand-green' : 'text-brand-red'}`}>
                           + ₹{lastTransaction.amount}
                        </p>
                        <p className="text-sm text-white">From {lastTransaction.party.name}</p>
                    </>
                ) : (
                    <p className="text-lg text-dark-text-secondary py-4">No transactions yet.</p>
                )}
            </div>

            <button
                onClick={onStartPayment}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-brand-blue-light focus:outline-none focus:ring-4 focus:ring-brand-blue-light focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
            >
                <CameraIcon className="w-6 h-6" />
                <span>Scan Customer to Charge</span>
            </button>
            
            <TransactionHistory transactions={transactions} perspective="merchant" />
        </div>
    );
};

export default MerchantDashboard;
