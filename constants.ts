
import { User, Transaction, TransactionType } from './types';

export const MOCK_USERS: User[] = [
  { id: 'user_1', name: 'Víctor', avatarUrl: 'https://i.pravatar.cc/150?u=user_1' },
  { id: 'user_2', name: 'Samuel', avatarUrl: 'https://i.pravatar.cc/150?u=user_2' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_1',
    type: TransactionType.INVESTMENT,
    amount: 10,
    description: 'Inversión inicial de Víctor',
    date: new Date('2024-07-10T09:00:00Z').toISOString(),
    contributors: [{ userId: 'user_1', amount: 10 }],
  },
  {
    id: 'tx_2',
    type: TransactionType.INVESTMENT,
    amount: 20,
    description: 'Inversión inicial de Samuel',
    date: new Date('2024-07-10T09:05:00Z').toISOString(),
    contributors: [{ userId: 'user_2', amount: 20 }],
  },
  {
    id: 'tx_3',
    type: TransactionType.EXPENSE,
    amount: 15,
    description: 'Publicidad de Instagram',
    date: new Date('2024-07-15T14:30:00Z').toISOString(),
    // Gasto personalizado: Víctor 10, Samuel 5
    contributors: [
      { userId: 'user_1', amount: 10 },
      { userId: 'user_2', amount: 5 },
    ],
  },
  {
    id: 'tx_4',
    type: TransactionType.INCOME,
    amount: 50,
    description: 'Primer pago de cliente',
    date: new Date('2024-07-20T11:00:00Z').toISOString(),
  },
  {
    id: 'tx_5',
    type: TransactionType.EXPENSE,
    amount: 8,
    description: 'Suscripción a software',
    date: new Date('2024-07-22T16:45:00Z').toISOString(),
    // Gasto pagado por una sola persona
    contributors: [{ userId: 'user_2', amount: 8 }],
  },
  {
    id: 'tx_6',
    type: TransactionType.EXPENSE,
    amount: 12,
    description: 'Almuerzo de equipo',
    date: new Date('2024-07-25T10:20:00Z').toISOString(),
    // Gasto pagado con los fondos del proyecto (no afecta balances personales)
  },
];
