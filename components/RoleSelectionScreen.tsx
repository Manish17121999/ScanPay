import React from 'react';
import { StoreIcon } from './icons/StoreIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';

interface RoleSelectionScreenProps {
  onSelectRole: (role: 'merchant' | 'user') => void;
}

const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ onSelectRole }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-dark-card rounded-2xl shadow-2xl animate-fade-in">
      <h1 className="text-4xl font-bold text-white mb-2">UPI Face Pay</h1>
      <p className="text-dark-text-secondary mb-8">The future of payments is here. Please select your role to continue.</p>
      <div className="w-full space-y-4">
        <button
          onClick={() => onSelectRole('merchant')}
          className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gray-700 text-white font-bold rounded-xl hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
        >
          <StoreIcon className="w-6 h-6" />
          <span>I am a Merchant</span>
        </button>
        <button
          onClick={() => onSelectRole('user')}
          className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-brand-blue-light focus:outline-none focus:ring-4 focus:ring-brand-blue-light focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
        >
          <UserCircleIcon className="w-6 h-6" />
          <span>I am a User</span>
        </button>
      </div>
    </div>
  );
};

export default RoleSelectionScreen;
