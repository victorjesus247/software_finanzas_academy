
import React from 'react';

interface DashboardProps {
  totalInvestment: number;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

const Card: React.FC<{ title: string; amount: number; colorClass: string }> = ({ title, amount, colorClass }) => (
  <div className="bg-secondary p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
    <h3 className="text-sm font-medium text-gray-400 uppercase">{title}</h3>
    <p className={`text-3xl font-bold mt-2 ${colorClass}`}>{formatCurrency(amount)}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ totalInvestment, totalIncome, totalExpenses, balance }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card title="Current Balance" amount={balance} colorClass="text-accent" />
      <Card title="Total Investment" amount={totalInvestment} colorClass="text-light" />
      <Card title="Total Income" amount={totalIncome} colorClass="text-success" />
      <Card title="Total Expenses" amount={totalExpenses} colorClass="text-danger" />
    </div>
  );
};

export default Dashboard;
