import React from 'react';
import GlassCard from './GlassCard';

export default function DashboardOverview({ expenses, incomes }) {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalIncomes = incomes ? incomes.reduce((sum, inc) => sum + inc.amount, 0) : 0;
  
  const balance = totalIncomes - totalExpenses;
  const percentage = totalIncomes > 0 ? (totalExpenses / totalIncomes) * 100 : 0;
  const isOverLimit = percentage >= 100;
  const isWarning = percentage >= 80 && percentage < 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Bilanz Card */}
      <GlassCard className="md:col-span-3 flex flex-col justify-center items-center py-8 relative overflow-hidden group">
        <div className="absolute -right-6 -top-6 w-32 h-32 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
        <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
        
        <div className="flex justify-between items-center w-full mb-2 z-10 px-4">
          <h2 className="text-sm font-medium text-dynamic-muted tracking-wide uppercase">Aktuelle Bilanz</h2>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${balance >= 0 ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
            {balance >= 0 ? 'Positiv' : 'Negativ'}
          </span>
        </div>

        <p className={`text-4xl md:text-5xl font-bold tracking-tight relative z-10 mb-5 ${balance >= 0 ? 'text-dynamic-bold' : 'text-red-500'}`}>
          {balance > 0 ? '+' : ''}{balance.toFixed(2)} <span className="text-2xl text-dynamic-muted font-normal">€</span>
        </p>

        <div className="w-full px-6 z-10">
          <div className="h-2 w-full bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full transition-all duration-1000 ease-out ${isOverLimit ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-blue-500'}`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2">
            <p className="text-[11px] text-gray-400">Ausgaben / Einnahmen Ratio</p>
            <p className={`text-[11px] font-medium ${isOverLimit ? 'text-red-500' : isWarning ? 'text-yellow-500' : 'text-gray-500'}`}>
              {percentage.toFixed(1)}%
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Einnahmen Summary */}
      <GlassCard className="flex flex-col justify-center items-center py-6 relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-700"></div>
        <h3 className="text-xs font-medium text-dynamic-muted tracking-wide uppercase mb-2">Einnahmen</h3>
        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
          +{totalIncomes.toFixed(2)} €
        </p>
      </GlassCard>

      {/* Ausgaben Summary */}
      <GlassCard className="flex flex-col justify-center items-center py-6 relative overflow-hidden group md:col-span-2">
        <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-700"></div>
        <h3 className="text-xs font-medium text-dynamic-muted tracking-wide uppercase mb-2">Ausgaben</h3>
        <p className="text-2xl font-bold text-red-500 dark:text-red-400">
          -{totalExpenses.toFixed(2)} €
        </p>
      </GlassCard>
    </div>
  );
}
