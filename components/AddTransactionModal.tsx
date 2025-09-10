
import React, { useState, useMemo } from 'react';
import { Transaction, TransactionType, User, Contributor } from '../types';
import { XMarkIcon } from './Icons';

interface AddTransactionModalProps {
  onClose: () => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  currentUser: User;
  users: User[];
}

type PaymentOption = 'project' | 'single' | 'equal' | 'custom';

const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ onClose, onAddTransaction, currentUser, users }) => {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  // State for Investments
  const [investorId, setInvestorId] = useState(currentUser.id);

  // State for Expenses
  const [paymentOption, setPaymentOption] = useState<PaymentOption>('project');
  const [singlePayerId, setSinglePayerId] = useState(currentUser.id);
  const [equalSplitUserIds, setEqualSplitUserIds] = useState<string[]>([currentUser.id]);
  const [customSplit, setCustomSplit] = useState<Contributor[]>(
    users.map(u => ({ userId: u.id, amount: 0 }))
  );

  const customSplitTotal = useMemo(() => {
    return customSplit.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
  }, [customSplit]);

  const totalAmount = parseFloat(amount) || 0;
  const isCustomSplitValid = Math.abs(totalAmount - customSplitTotal) < 0.01;

  const handleCustomSplitChange = (userId: string, value: string) => {
    const newAmount = parseFloat(value) || 0;
    setCustomSplit(prev =>
      prev.map(s => (s.userId === userId ? { ...s, amount: newAmount } : s))
    );
  };

  const handleEqualSplitToggle = (userId: string) => {
    setEqualSplitUserIds(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || !description) return;

    let contributors: Contributor[] | undefined = undefined;

    if (type === TransactionType.INVESTMENT) {
      contributors = [{ userId: investorId, amount: parsedAmount }];
    } else if (type === TransactionType.EXPENSE) {
      switch (paymentOption) {
        case 'single':
          contributors = [{ userId: singlePayerId, amount: parsedAmount }];
          break;
        case 'equal':
          if (equalSplitUserIds.length > 0) {
            const splitAmount = parsedAmount / equalSplitUserIds.length;
            contributors = equalSplitUserIds.map(id => ({
              userId: id,
              amount: splitAmount,
            }));
          }
          break;
        case 'custom':
          if (isCustomSplitValid) {
            contributors = customSplit.filter(s => s.amount > 0);
          } else {
            // Maybe show an alert
            alert("The custom split amounts don't add up to the total expense.");
            return;
          }
          break;
        case 'project':
        default:
          // contributors remains undefined for project fund
          break;
      }
    }

    // For income, contributors is also undefined

    const transactionData: Omit<Transaction, 'id' | 'date'> = {
      type,
      amount: parsedAmount,
      description,
      contributors,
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
                <label htmlFor="investor" className={labelClasses}>Inversor</label>
                <select
                  id="investor"
                  value={investorId}
                  onChange={(e) => setInvestorId(e.target.value)}
                  className={inputClasses}
                >
                  {users.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>
             </div>
          )}

          {type === TransactionType.EXPENSE && (
            <div className="space-y-4 p-4 border border-gray-700 rounded-lg">
              <label className={labelClasses}>¿Quién pagó este gasto?</label>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {(['project', 'single', 'equal', 'custom'] as PaymentOption[]).map(opt => (
                  <label key={opt} className="flex items-center gap-2 text-light cursor-pointer">
                    <input
                      type="radio"
                      name="paymentOption"
                      value={opt}
                      checked={paymentOption === opt}
                      onChange={() => setPaymentOption(opt)}
                      className="form-radio bg-primary border-gray-500 text-accent focus:ring-accent"
                    />
                    { {project: 'Fondo del Proyecto', single: 'Un miembro', equal: 'Dividido', custom: 'Personalizado'}[opt] }
                  </label>
                ))}
              </div>

              {paymentOption === 'single' && (
                <div>
                  <label htmlFor="singlePayer" className={labelClasses}>Miembro</label>
                  <select id="singlePayer" value={singlePayerId} onChange={e => setSinglePayerId(e.target.value)} className={inputClasses}>
                    {users.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
                  </select>
                </div>
              )}

              {paymentOption === 'equal' && (
                <div>
                  <label className={labelClasses}>Seleccionar miembros</label>
                  <div className="space-y-2 max-h-32 overflow-y-auto p-2 border border-gray-700 rounded-md">
                    {users.map(user => (
                      <label key={user.id} className="flex items-center gap-2 text-light cursor-pointer">
                        <input
                          type="checkbox"
                          checked={equalSplitUserIds.includes(user.id)}
                          onChange={() => handleEqualSplitToggle(user.id)}
                          className="form-checkbox bg-primary border-gray-500 text-accent focus:ring-accent rounded"
                        />
                        {user.name}
                      </label>
                    ))}
                  </div>
                  {equalSplitUserIds.length > 0 && (
                    <p className="text-xs text-gray-400 mt-1">
                      ${(totalAmount / equalSplitUserIds.length).toFixed(2)} por persona.
                    </p>
                  )}
                </div>
              )}

              {paymentOption === 'custom' && (
                <div>
                  <label className={labelClasses}>Introducir montos</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto p-2 border border-gray-700 rounded-md">
                    {users.map(user => (
                      <div key={user.id} className="flex items-center justify-between gap-2">
                        <label htmlFor={`custom-${user.id}`} className="text-light">{user.name}</label>
                        <input
                          id={`custom-${user.id}`}
                          type="number"
                          placeholder="0.00"
                          step="0.01"
                          min="0"
                          value={customSplit.find(s => s.userId === user.id)?.amount || ''}
                          onChange={e => handleCustomSplitChange(user.id, e.target.value)}
                          className="bg-primary border border-gray-600 rounded-md py-1 px-2 text-light w-24 text-right"
                        />
                      </div>
                    ))}
                  </div>
                  <div className={`text-xs mt-1 flex justify-between ${isCustomSplitValid ? 'text-gray-400' : 'text-danger'}`}>
                    <span>Total: ${customSplitTotal.toFixed(2)}</span>
                    {!isCustomSplitValid && <span>Debe ser ${totalAmount.toFixed(2)}</span>}
                  </div>
                </div>
              )}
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
