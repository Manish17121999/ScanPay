import React, { useState, useCallback } from 'react';
import { AppMode, PaymentFlowState, Transaction } from './types';
import RoleSelectionScreen from './components/RoleSelectionScreen';
import MerchantDashboard from './components/MerchantDashboard';
import UserDashboard from './components/UserDashboard';
import FaceScanner from './components/FaceScanner';
import PaymentDetails from './components/PaymentDetails';
import PinInput from './components/PinInput';
import ConfirmationScreen from './components/ConfirmationScreen';
import RegistrationFlow from './components/RegistrationFlow';

export interface UserData {
  name: string;
  bankName: string;
  accountLastFour: string;
  avatarUrl: string;
  upiId: string;
}

const MOCK_CUSTOMER: UserData = {
    name: 'Alex Johnson',
    bankName: 'Digital Trust Bank',
    accountLastFour: '6789',
    avatarUrl: 'https://i.pravatar.cc/150?u=alexjohnson',
    upiId: 'alex.j@digitalbank'
};

const MOCK_MERCHANT: UserData = {
    name: 'The Daily Grind Cafe',
    bankName: 'Commerce United',
    accountLastFour: '1121',
    avatarUrl: 'https://i.pravatar.cc/150?u=dailygrind',
    upiId: 'payments@dailygrind.cafe'
};

const App: React.FC = () => {
    const [appMode, setAppMode] = useState<AppMode>(AppMode.WELCOME);
    const [flowState, setFlowState] = useState<PaymentFlowState>(PaymentFlowState.NONE);
    
    // User state
    const [isUserRegistered, setIsUserRegistered] = useState(false);
    const [currentUser, setCurrentUser] = useState<UserData | null>(null);
    
    // Transaction state
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [activeTransaction, setActiveTransaction] = useState<{ amount: string; customer: UserData; merchant: UserData } | null>(null);

    const resetToDashboard = useCallback(() => {
        setFlowState(PaymentFlowState.NONE);
        setActiveTransaction(null);
    }, []);

    // FIX: The status parameter type was changed from PaymentStatus to 'success' | 'failed' 
    // to align with the Transaction interface, which does not support a 'pending' state.
    const handleTransactionComplete = useCallback((status: 'success' | 'failed') => {
        if (!activeTransaction) return;

        const newTransaction: Transaction = {
            id: Math.random().toString(36).substr(2, 9),
            amount: activeTransaction.amount,
            party: appMode === AppMode.MERCHANT ? activeTransaction.customer : activeTransaction.merchant,
            type: appMode === AppMode.MERCHANT ? 'credit' : 'debit',
            timestamp: new Date(),
            status: status
        };
        
        if (status === 'success') {
            setTransactions(prev => [newTransaction, ...prev]);
        }

        setFlowState(PaymentFlowState.CONFIRMATION);
    }, [activeTransaction, appMode]);

    const handlePinSubmit = useCallback((pin: string) => {
        const status = pin === '1234' ? 'success' : 'failed';
        handleTransactionComplete(status);
    }, [handleTransactionComplete]);
    
    const handleRegistrationComplete = useCallback((userData: UserData) => {
        setCurrentUser(userData);
        setIsUserRegistered(true);
        setFlowState(PaymentFlowState.NONE);
    }, []);

    const renderMerchantFlow = () => {
        switch (flowState) {
            case PaymentFlowState.NONE:
                return <MerchantDashboard merchant={MOCK_MERCHANT} transactions={transactions} onStartPayment={() => setFlowState(PaymentFlowState.MERCHANT_SCAN_CUSTOMER)} onBack={() => setAppMode(AppMode.WELCOME)} />;
            case PaymentFlowState.MERCHANT_SCAN_CUSTOMER:
                return <FaceScanner 
                    onSuccess={() => {
                        setActiveTransaction({ amount: '', customer: MOCK_CUSTOMER, merchant: MOCK_MERCHANT });
                        setFlowState(PaymentFlowState.MERCHANT_ENTER_AMOUNT);
                    }} 
                    onCancel={resetToDashboard} 
                />;
            case PaymentFlowState.MERCHANT_ENTER_AMOUNT:
                return <PaymentDetails 
                    userData={activeTransaction!.customer}
                    actor="merchant"
                    onSubmit={(amount) => {
                        setActiveTransaction(prev => ({ ...prev!, amount }));
                        setFlowState(PaymentFlowState.CUSTOMER_ENTER_PIN); // Simplified, skipping handoff screen for brevity
                    }}
                />;
            case PaymentFlowState.CUSTOMER_ENTER_PIN:
                return <PinInput 
                    amount={activeTransaction!.amount} 
                    userData={activeTransaction!.customer}
                    recipientName={MOCK_MERCHANT.name}
                    onSubmit={handlePinSubmit} 
                />;
            case PaymentFlowState.CONFIRMATION:
                return <ConfirmationScreen 
                    status={transactions[0]?.status || 'failed'} 
                    amount={activeTransaction!.amount} 
                    from={activeTransaction!.customer}
                    to={activeTransaction!.merchant}
                    perspective="merchant"
                    onDone={resetToDashboard} 
                />;
            default:
                return null;
        }
    };

    const renderUserFlow = () => {
        if (!isUserRegistered) {
            return <RegistrationFlow onComplete={handleRegistrationComplete} onBack={() => setAppMode(AppMode.WELCOME)} />;
        }
        
        switch (flowState) {
            case PaymentFlowState.NONE:
                return <UserDashboard user={currentUser!} transactions={transactions} onStartPayment={() => {
                    setActiveTransaction({ amount: '', customer: currentUser!, merchant: MOCK_MERCHANT });
                    setFlowState(PaymentFlowState.USER_ENTER_DETAILS);
                }} onBack={() => setAppMode(AppMode.WELCOME)} />;
            case PaymentFlowState.USER_ENTER_DETAILS:
                 return <PaymentDetails 
                    userData={activeTransaction!.merchant}
                    actor="user"
                    onSubmit={(amount) => {
                        setActiveTransaction(prev => ({ ...prev!, amount }));
                        setFlowState(PaymentFlowState.CUSTOMER_ENTER_PIN);
                    }}
                />;
            case PaymentFlowState.CUSTOMER_ENTER_PIN:
                return <PinInput 
                    amount={activeTransaction!.amount} 
                    userData={currentUser!}
                    recipientName={MOCK_MERCHANT.name}
                    onSubmit={handlePinSubmit} 
                />;
            case PaymentFlowState.CONFIRMATION:
                return <ConfirmationScreen 
                    status={transactions[0]?.status || 'failed'} 
                    amount={activeTransaction!.amount} 
                    from={currentUser!}
                    to={MOCK_MERCHANT}
                    perspective="user"
                    onDone={resetToDashboard} 
                />;
            default:
                return null;
        }
    };

    const renderContent = () => {
        switch (appMode) {
            case AppMode.MERCHANT:
                return renderMerchantFlow();
            case AppMode.USER:
                return renderUserFlow();
            case AppMode.WELCOME:
            default:
                return <RoleSelectionScreen onSelectRole={(role) => setAppMode(role === 'merchant' ? AppMode.MERCHANT : AppMode.USER)} />;
        }
    };

    return (
        <div className="min-h-screen bg-dark-bg text-dark-text flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md mx-auto">
                {renderContent()}
            </div>
        </div>
    );
};

export default App;