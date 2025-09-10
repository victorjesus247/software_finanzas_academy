
import React from 'react';
import { Transaction, TransactionType, User, Contributor } from '../types';
import { ArrowUpIcon, ArrowDownIcon, PiggyBankIcon } from './Icons';

interface TransactionListProps {
  transactions: Transaction[];
  users: User[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const TransactionIcon: React.FC<{ type: TransactionType }> = ({ type }) => {
  switch (type) {
    case TransactionType.INVESTMENT:
      return (
        <div className="p-2 rounded-full bg-blue-500/20 text-blue-400">
          <PiggyBankIcon className="w-5 h-5" />
        </div>
      );
    case TransactionType.INCOME:
      return (
        <div className="p-2 rounded-full bg-success/20 text-success">
          <ArrowUpIcon className="w-5 h-5" />
        </div>
      );
    case TransactionType.EXPENSE:
      return (
        <div className="p-2 rounded-full bg-danger/20 text-danger">
          <ArrowDownIcon className="w-5 h-5" />
        </div>
      );
    default:
      return null;
  }
};

const getContributorString = (contributors: Contributor[], userMap: Map<string, User>): string => {
  if (!contributors || contributors.length === 0) return 'Fondo del Proyecto';
  return contributors
    .map(c => {
      const user = userMap.get(c.userId);
      return `${user ? user.name : 'Desconocido'} (${formatCurrency(c.amount)})`;
    })
    .join(', ');
};

const TransactionList: React.FC<TransactionListProps> = ({ transactions, users }) => {
  const userMap = new Map(users.map(user => [user.id, user]));

  return (
    <div className="bg-secondary p-4 rounded-xl shadow-lg">
      <ul className="divide-y divide-gray-700">
        {transactions.length === 0 ? (
          <p className="text-center text-gray-400 py-8">No transactions yet.</p>
        ) : (
          transactions.map(tx => {
            const amountColor = tx.type === TransactionType.EXPENSE ? 'text-danger' : 'text-success';
            const sign = tx.type === TransactionType.EXPENSE ? '-' : '+';

            return (
              <li key={tx.id} className="flex items-center justify-between p-3 hover:bg-primary/50 transition-colors duration-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <TransactionIcon type={tx.type} />
                  <div>
                    <p className="font-semibold text-light">{tx.description}</p>
                    <div className="text-sm text-gray-400 flex items-center gap-2">
                      <span>{formatDate(tx.date)}</span>
                      {tx.type !== TransactionType.INCOME && tx.contributors && (
                        <>
                          <span>&middot;</span>
                          <span className="truncate">
                            {tx.type === TransactionType.INVESTMENT ? 'Inversor: ' : 'Pagado por: '}
                            {getContributorString(tx.contributors, userMap)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <p className={`font-bold text-lg ${amountColor}`}>
                  {sign} {formatCurrency(tx.amount)}
                </p>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default TransactionList;
