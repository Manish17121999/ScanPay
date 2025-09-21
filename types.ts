import { UserData } from "./App";

export enum AppMode {
  WELCOME,
  MERCHANT,
  USER,
}

export enum PaymentFlowState {
  NONE,
  // Merchant flow
  MERCHANT_SCAN_CUSTOMER,
  MERCHANT_ENTER_AMOUNT,
  MERCHANT_HANDOFF_TO_CUSTOMER,
  CUSTOMER_ENTER_PIN,
  CONFIRMATION,
  // User flow
  USER_REGISTRATION_START,
  USER_REGISTRATION_SCAN,
  USER_REGISTRATION_DETAILS,
  USER_PAYMENT_SCAN_SELF,
  USER_ENTER_DETAILS,
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: string;
  party: UserData;
  timestamp: Date;
  status: 'success' | 'failed';
}

export type PaymentStatus = 'success' | 'failed' | 'pending';
