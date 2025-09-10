
export enum TransactionType {
  INVESTMENT = 'investment',
  INCOME = 'income',
  EXPENSE = 'expense',
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Transaction {
  id: string;
  userId?: string; // Optional, but required for investments
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
}
