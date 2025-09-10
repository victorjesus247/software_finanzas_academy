
import React, { useMemo } from 'react';
import { User, Transaction, TransactionType } from '../types';

interface UserProfilesProps {
  users: User[];
  transactions: Transaction[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

const UserProfiles: React.FC<UserProfilesProps> = ({ users, transactions }) => {
  const userBalances = useMemo(() => {
    const balances = new Map<string, number>();
    users.forEach(user => balances.set(user.id, 0));

    transactions.forEach(tx => {
      if (tx.contributors) {
        tx.contributors.forEach(c => {
          const currentBalance = balances.get(c.userId) || 0;
          const amount = tx.type === TransactionType.EXPENSE ? -c.amount : c.amount;
          balances.set(c.userId, currentBalance + amount);
        });
      }
    });
    return balances;
  }, [users, transactions]);

  return (
    <div className="bg-secondary p-6 rounded-xl shadow-lg h-full">
      <h2 className="text-xl font-bold text-light mb-4 border-b border-gray-700 pb-2">Miembros Fundadores</h2>
      <ul className="space-y-4">
        {users.map(user => (
          <li key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-semibold text-light">{user.name}</p>
                <p className="text-sm text-gray-400">Balance Personal</p>
              </div>
            </div>
            <p className="font-bold text-light">{formatCurrency(userBalances.get(user.id) || 0)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserProfiles;
