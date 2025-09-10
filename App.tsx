
import React, { useState, useMemo, useCallback } from 'react';
import { User, Transaction, TransactionType } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import UserProfiles from './components/UserProfiles';
import TransactionList from './components/TransactionList';
import AddTransactionModal from './components/AddTransactionModal';
import { PlusIcon } from './components/Icons';
import { MOCK_USERS, MOCK_TRANSACTIONS } from './constants';

const App: React.FC = () => {
  const [users, setUsers] = useLocalStorage<User[]>('users', MOCK_USERS);
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', MOCK_TRANSACTIONS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(users[0]);

  const financialSummary = useMemo(() => {
    let totalInvestment = 0;
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(tx => {
      switch (tx.type) {
        case TransactionType.INVESTMENT:
          totalInvestment += tx.amount;
          break;
        case TransactionType.INCOME:
          totalIncome += tx.amount;
          break;
        case TransactionType.EXPENSE:
          totalExpenses += tx.amount;
          break;
      }
    });

    const balance = totalInvestment + totalIncome - totalExpenses;
    return { totalInvestment, totalIncome, totalExpenses, balance };
  }, [transactions]);

  const handleAddTransaction = useCallback((transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, [setTransactions]);

  return (
    <div className="min-h-screen bg-primary font-sans">
      <Header currentUser={currentUser} />
      <main className="container mx-auto p-4 md:p-8">
        <Dashboard {...financialSummary} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-light">Recent Transactions</h2>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-accent hover:bg-sky-400 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                <PlusIcon className="w-5 h-5" />
                Add Record
              </button>
            </div>
            <TransactionList transactions={transactions} users={users} />
          </div>
          <div className="lg:col-span-1">
            <UserProfiles users={users} transactions={transactions} />
          </div>
        </div>
      </main>

      {isModalOpen && (
        <AddTransactionModal
          onClose={() => setIsModalOpen(false)}
          onAddTransaction={handleAddTransaction}
          currentUser={currentUser}
          users={users}
        />
      )}
    </div>
  );
};

export default App;
