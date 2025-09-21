import React, { useState } from 'react';
import { UserData } from '../App';

interface PaymentDetailsProps {
  userData: UserData;
  onSubmit: (amount: string) => void;
  actor: 'user' | 'merchant';
}

const PaymentDetails: React.FC<PaymentDetailsProps> = ({ userData, onSubmit, actor }) => {
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseFloat(amount) > 0) {
      onSubmit(amount);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
    }
  };

  const title = actor === 'user' ? "Enter Amount" : "Enter Amount to Charge";
  const payingToText = actor === 'user' ? `Paying to ${userData.name}` : `Charging ${userData.name}`;
  const buttonText = actor === 'user' ? "Proceed to Pay" : "Request Payment";

  return (
    <div className="flex flex-col p-6 bg-dark-card rounded-2xl shadow-2xl animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-4 text-center">{title}</h2>
      
      <div className="flex flex-col items-center bg-gray-700 p-4 rounded-xl mb-6">
        <img src={userData.avatarUrl} alt={userData.name} className="w-20 h-20 rounded-full mb-3 border-4 border-brand-blue" />
        <p className="font-semibold text-lg text-white">{payingToText}</p>
        <p className="text-sm text-brand-blue-light font-mono">{userData.upiId}</p>
        {actor === 'merchant' && <p className="text-sm text-dark-text-secondary mt-1">{userData.bankName} (•••• {userData.accountLastFour})</p>}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="relative mb-6">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-4xl text-dark-text-secondary font-bold">₹</span>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={handleAmountChange}
            placeholder="0.00"
            autoFocus
            className="w-full bg-gray-900 text-white text-5xl font-bold text-center py-4 pl-12 pr-4 rounded-xl border-2 border-gray-600 focus:border-brand-blue focus:ring-brand-blue focus:outline-none transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={!amount || parseFloat(amount) <= 0}
          className="w-full px-6 py-4 bg-brand-blue text-white text-lg font-bold rounded-xl hover:bg-brand-blue-light focus:outline-none focus:ring-4 focus:ring-brand-blue-light focus:ring-opacity-50 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {buttonText}
        </button>
      </form>
    </div>
  );
};

export default PaymentDetails;
