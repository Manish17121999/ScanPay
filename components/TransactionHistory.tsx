import React from 'react';
import { Transaction } from '../types';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { StoreIcon } from './icons/StoreIcon';

interface TransactionHistoryProps {
  transactions: Transaction[];
  perspective: 'user' | 'merchant';
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions, perspective }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-bold text-white mb-3">Transaction History</h3>
      <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
        {transactions.length === 0 ? (
          <p className="text-dark-text-secondary text-center py-4">No transactions to show.</p>
        ) : (
          transactions.map((tx) => {
            const isCredit = (perspective === 'merchant' && tx.type === 'credit') || (perspective === 'user' && tx.type === 'credit');
            const Icon = perspective === 'user' ? StoreIcon : UserCircleIcon;

            return (
              <div key={tx.id} className="flex items-center justify-between bg-gray-800 p-3 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-700 p-2 rounded-full">
                     <Icon className="w-6 h-6 text-dark-text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{tx.party.name}</p>
                    <p className="text-xs text-dark-text-secondary">
                      {tx.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                   <p className={`font-bold text-lg ${
                       tx.status === 'failed' ? 'text-brand-red' : 
                       isCredit ? 'text-brand-green' : 'text-white'
                   }`}>
                    {isCredit ? '+' : '-'} ₹{tx.amount}
                   </p>
                   {tx.status === 'failed' && <p className="text-xs text-brand-red">Failed</p>}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
