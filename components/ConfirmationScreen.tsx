import React from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { UserData } from '../App';

interface ConfirmationScreenProps {
  status: 'success' | 'failed';
  amount: string;
  from: UserData;
  to: UserData;
  perspective: 'user' | 'merchant';
  onDone: () => void;
}

const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({ status, amount, from, to, perspective, onDone }) => {
  const isSuccess = status === 'success';

  const title = isSuccess 
    ? (perspective === 'user' ? 'Payment Successful' : 'Payment Received')
    : 'Payment Failed';

  const message = isSuccess
    ? (perspective === 'user' ? `Paid to ${to.name}` : `Received from ${from.name}`)
    : 'Your transaction could not be completed. Please try again.';

  return (
    <div className="flex flex-col items-center p-8 bg-dark-card rounded-2xl shadow-2xl animate-fade-in">
      <div className={`mb-6 ${isSuccess ? 'text-brand-green' : 'text-brand-red'}`}>
        {isSuccess ? <CheckCircleIcon className="w-24 h-24" /> : <XCircleIcon className="w-24 h-24" />}
      </div>
      <h2 className={`text-3xl font-bold mb-2 ${isSuccess ? 'text-white' : 'text-brand-red'}`}>
        {title}
      </h2>
      
      {isSuccess && (
        <p className="text-5xl font-bold text-white my-4">₹{amount}</p>
      )}

      <p className="text-dark-text-secondary mb-8 text-center">
        {message}
      </p>

      {isSuccess && (
        <div className="w-full bg-gray-700 rounded-xl p-4 mb-8 text-left space-y-3">
          <div className="flex justify-between">
              <span className="text-dark-text-secondary">To</span>
              <span className="font-semibold text-white text-right">{to.name}<br/><span className="text-xs font-mono">{to.upiId}</span></span>
          </div>
          <div className="flex justify-between">
              <span className="text-dark-text-secondary">From</span>
              <span className="font-semibold text-white text-right">{from.name}<br/><span className="text-xs">{from.bankName} (•••• {from.accountLastFour})</span></span>
          </div>
          <div className="flex justify-between">
              <span className="text-dark-text-secondary">Transaction ID</span>
              <span className="font-semibold text-white">{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
          </div>
        </div>
      )}

      <button
        onClick={onDone}
        className="w-full px-6 py-3 bg-brand-blue text-white font-bold rounded-xl hover:bg-brand-blue-light focus:outline-none focus:ring-4 focus:ring-brand-blue-light focus:ring-opacity-50 transition-all duration-300"
      >
        {isSuccess ? 'Done' : 'Try Again'}
      </button>
    </div>
  );
};

export default ConfirmationScreen;
