import React, { useState, useEffect } from 'react';
import { UserData } from '../App';

interface PinInputProps {
  amount: string;
  userData: UserData;
  recipientName: string;
  onSubmit: (pin: string) => void;
}

const PIN_LENGTH = 4;

const PinInput: React.FC<PinInputProps> = ({ amount, userData, recipientName, onSubmit }) => {
  const [pin, setPin] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (pin.length === PIN_LENGTH) {
      setIsLoading(true);
      setTimeout(() => {
        onSubmit(pin);
      }, 1000);
    }
  }, [pin, onSubmit]);
  
  const handleKeyClick = (key: string) => {
    if (isLoading || pin.length >= PIN_LENGTH) return;
    setPin(prev => prev + key);
  };

  const handleDelete = () => {
    if (isLoading) return;
    setPin(prev => prev.slice(0, -1));
  };
  
  const renderPinDots = () => {
    const dots = [];
    for (let i = 0; i < PIN_LENGTH; i++) {
      dots.push(
        <div
          key={i}
          className={`w-4 h-4 rounded-full transition-all duration-200 ${
            i < pin.length ? 'bg-brand-blue' : 'bg-gray-600'
          }`}
        ></div>
      );
    }
    return dots;
  };

  const keypadKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

  return (
    <div className="flex flex-col p-6 bg-dark-card rounded-2xl shadow-2xl animate-fade-in w-full max-w-sm mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-white">Enter UPI PIN</h2>
        <p className="text-dark-text-secondary text-sm">to pay ₹{amount} to {recipientName}</p>
        <p className="text-dark-text-secondary text-xs mt-1">From: {userData.bankName} (•••• {userData.accountLastFour})</p>
      </div>

      <div className={`flex justify-center items-center gap-4 mb-8`}>
        {renderPinDots()}
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-48">
          <div className="w-12 h-12 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
          <p className="mt-4 text-dark-text-secondary">Processing Payment...</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {keypadKeys.map((key, index) => (
            <button
              key={index}
              onClick={() => (key === '⌫' ? handleDelete() : key !== '' && handleKeyClick(key))}
              className={`py-4 text-2xl font-bold rounded-lg transition-colors duration-200 ${
                key === '' ? 'cursor-default' : 'bg-gray-700 hover:bg-gray-600 text-white'
              }`}
              disabled={key === ''}
            >
              {key}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PinInput;
