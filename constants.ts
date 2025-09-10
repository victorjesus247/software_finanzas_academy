
import { User, Transaction, TransactionType } from './types';

export const MOCK_USERS: User[] = [
  { id: 'user_1', name: 'Ana Torres', avatarUrl: 'https://i.pravatar.cc/150?u=user_1' },
  { id: 'user_2', name: 'Carlos Gomez', avatarUrl: 'https://i.pravatar.cc/150?u=user_2' },
  { id: 'user_3', name: 'Sofia Rodriguez', avatarUrl: 'https://i.pravatar.cc/150?u=user_3' },
  { id: 'user_4', name: 'David Lee', avatarUrl: 'https://i.pravatar.cc/150?u=user_4' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_1',
    userId: 'user_1',
    type: TransactionType.INVESTMENT,
    amount: 5000,
    description: 'Initial capital contribution',
    date: new Date('2024-07-10T09:00:00Z').toISOString(),
  },
  {
    id: 'tx_2',
    userId: 'user_2',
    type: TransactionType.INVESTMENT,
    amount: 5000,
    description: 'Initial capital contribution',
    date: new Date('2024-07-10T09:05:00Z').toISOString(),
  },
  {
    id: 'tx_3',
    type: TransactionType.EXPENSE,
    amount: 1200,
    description: 'Office rent - August',
    date: new Date('2024-07-15T14:30:00Z').toISOString(),
  },
  {
    id: 'tx_4',
    type: TransactionType.INCOME,
    amount: 2500,
    description: 'First student cohort tuition fees',
    date: new Date('2024-07-20T11:00:00Z').toISOString(),
  },
  {
    id: 'tx_5',
    userId: 'user_3',
    type: TransactionType.INVESTMENT,
    amount: 3000,
    description: 'Equipment purchase investment',
    date: new Date('2024-07-22T16:45:00Z').toISOString(),
  },
  {
    id: 'tx_6',
    type: TransactionType.EXPENSE,
    amount: 450,
    description: 'Lab supplies',
    date: new Date('2024-07-25T10:20:00Z').toISOString(),
  },
];
