import React, { useState, useEffect } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import DashboardOverview from '../components/DashboardOverview';
import ExpenseChart from '../components/ExpenseChart';
import IncomeChart from '../components/IncomeChart';
import ExpenseTrendChart from '../components/ExpenseTrendChart';
import Sidebar from '../components/Sidebar';
import IncomeForm from '../components/IncomeForm';
import IncomeList from '../components/IncomeList';
import ModuleHeader from '../components/ModuleHeader';

export default function FinanceTracker({ onBack }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [incomes, setIncomes] = useState(() => {
    const saved = localStorage.getItem('incomes');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [subscriptions, setSubscriptions] = useState(() => {
    const saved = localStorage.getItem('subscriptions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [incomeSubscriptions, setIncomeSubscriptions] = useState(() => {
    const saved = localStorage.getItem('incomeSubscriptions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('incomes', JSON.stringify(incomes));
  }, [incomes]);

  useEffect(() => {
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    localStorage.setItem('incomeSubscriptions', JSON.stringify(incomeSubscriptions));
  }, [incomeSubscriptions]);

  useEffect(() => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    const lastMonth = localStorage.getItem('lastProcessedMonth');
    
    if (lastMonth !== currentMonth) {
      if (subscriptions.length > 0) {
        const newDate = new Date().toISOString().split('T')[0];
        const newExpenses = subscriptions.map(sub => ({
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          amount: sub.amount,
          title: sub.title,
          category: sub.category,
          date: newDate,
          isRecurring: true
        }));
        
        setExpenses(prev => [...newExpenses, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
      }

      if (incomeSubscriptions.length > 0) {
        const newDate = new Date().toISOString().split('T')[0];
        const newIncomes = incomeSubscriptions.map(sub => ({
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          amount: sub.amount,
          title: sub.title,
          category: sub.category,
          date: newDate,
          isRecurring: true
        }));
        
        setIncomes(prev => [...newIncomes, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
      }

      localStorage.setItem('lastProcessedMonth', currentMonth);
    }
  }, [subscriptions, incomeSubscriptions]);

  const addExpense = (expense, isSubscription = false) => {
    setExpenses(prev => [expense, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
    
    if (isSubscription) {
      setSubscriptions(prev => [...prev, {
        title: expense.title,
        amount: expense.amount,
        category: expense.category
      }]);
    }
  };

  const deleteExpense = (id) => {
    const expense = expenses.find(e => e.id === id);
    if (expense && expense.isRecurring) {
      setSubscriptions(prev => prev.filter(s => s.title !== expense.title || s.amount !== expense.amount));
    }
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const editExpense = (updatedExpense) => {
    setExpenses(prev => 
      prev.map(e => e.id === updatedExpense.id ? updatedExpense : e)
          .sort((a, b) => new Date(b.date) - new Date(a.date))
    );
  };

  const addIncome = (income, isSubscription = false) => {
    setIncomes(prev => [income, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
    
    if (isSubscription) {
      setIncomeSubscriptions(prev => [...prev, {
        title: income.title,
        amount: income.amount,
        category: income.category
      }]);
    }
  };

  const deleteIncome = (id) => {
    const income = incomes.find(i => i.id === id);
    if (income && income.isRecurring) {
      setIncomeSubscriptions(prev => prev.filter(s => s.title !== income.title || s.amount !== income.amount));
    }
    setIncomes(prev => prev.filter(i => i.id !== id));
  };

  const editIncome = (updatedIncome) => {
    setIncomes(prev => 
      prev.map(i => i.id === updatedIncome.id ? updatedIncome : i)
          .sort((a, b) => new Date(b.date) - new Date(a.date))
    );
  };

  return (
    <div className="flex flex-col flex-1 module-enter">
      <ModuleHeader title="Finanztracker" onBack={onBack} />

      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 flex-1">
        {/* Sidebar */}
        <div className="md:w-64 flex-shrink-0">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-full min-w-0">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 gap-8 tab-content">
              <DashboardOverview expenses={expenses} incomes={incomes} />
              <ExpenseTrendChart expenses={expenses} incomes={incomes} />
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 tab-content">
              <IncomeChart incomes={incomes} />
              <ExpenseChart expenses={expenses} />
            </div>
          )}

          {activeTab === 'incomes' && (
            <div className="grid grid-cols-1 gap-8 tab-content">
              <IncomeForm onAddIncome={addIncome} />
              <IncomeList 
                incomes={incomes} 
                onDelete={deleteIncome} 
                onEdit={editIncome} 
              />
            </div>
          )}
          
          {activeTab === 'expenses' && (
            <div className="grid grid-cols-1 gap-8 tab-content">
              <ExpenseForm onAddExpense={addExpense} />
              <ExpenseList 
                expenses={expenses} 
                onDelete={deleteExpense} 
                onEdit={editExpense} 
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
