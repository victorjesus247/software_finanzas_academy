
import React, { useState } from 'react';
import { Transaction, TransactionType, User } from '../types';
import { XMarkIcon } from './Icons';

interface AddTransactionModalProps {
  onClose: () => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  currentUser: User;
  users: User[];
}

const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ onClose, onAddTransaction, currentUser, users }) => {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [userId, setUserId] = useState(currentUser.id); // For investments

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    const transactionData: Omit<Transaction, 'id' | 'date'> = {
      type,
      amount: parseFloat(amount),
      description,
      userId: type === TransactionType.INVESTMENT ? userId : undefined,
    };

    onAddTransaction(transactionData);
    onClose();
  };

  const inputClasses = "w-full bg-primary border border-gray-600 rounded-md py-2 px-3 text-light focus:outline-none focus:ring-2 focus:ring-accent";
  const labelClasses = "block text-sm font-medium text-gray-400 mb-1";
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-secondary rounded-xl shadow-2xl p-8 w-full max-w-md m-4 transform scale-100 transition-transform duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-light">Add New Record</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-light">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="type" className={labelClasses}>Type</label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value as TransactionType)}
              className={inputClasses}
            >
              <option value={TransactionType.EXPENSE}>Expense</option>
              <option value={TransactionType.INCOME}>Income</option>
              <option value={TransactionType.INVESTMENT}>Investment</option>
            </select>
          </div>
          
          {type === TransactionType.INVESTMENT && (
             <div>
                <label htmlFor="user" className={labelClasses}>Investor</label>
                <select
                  id="user"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className={inputClasses}
                >
                  {users.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>
             </div>
          )}

          <div>
            <label htmlFor="amount" className={labelClasses}>Amount ($)</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className={inputClasses}
              step="0.01"
              min="0"
            />
          </div>

          <div>
            <label htmlFor="description" className={labelClasses}>Description</label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Office Supplies"
              className={inputClasses}
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 bg-gray-600 hover:bg-gray-500 text-light font-semibold rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 bg-accent hover:bg-sky-400 text-white font-semibold rounded-lg transition-colors"
            >
              Add Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
