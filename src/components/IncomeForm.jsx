import React, { useState } from 'react';
import GlassCard from './GlassCard';

export default function IncomeForm({ onAddIncome }) {
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Gehalt');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isRecurring, setIsRecurring] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !title) return;

    onAddIncome({
      id: Date.now().toString(),
      amount: parseFloat(amount),
      title,
      category,
      date,
      isRecurring,
    }, isRecurring);

    setAmount('');
    setTitle('');
    setIsRecurring(false);
  };

  return (
    <GlassCard>
      <h2 className="text-xl font-semibold mb-5 text-dynamic-main">Neue Einnahme</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1">Betrag (€)</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="glass-input w-full"
            placeholder="0.00"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1">Titel</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="glass-input w-full"
            placeholder="z.B. Gehalt"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1">Kategorie</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="glass-input w-full appearance-none"
            style={{ backgroundColor: 'transparent' }}
          >
            <option value="Gehalt">Gehalt</option>
            <option value="Investitionen">Investitionen</option>
            <option value="Verkauf">Verkauf</option>
            <option value="Geschenke">Geschenke</option>
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1">Datum</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="glass-input w-full"
            style={{ backgroundColor: 'transparent' }}
            required
          />
        </div>
        <div className="flex items-center space-x-2 mt-1 mb-2">
          <input 
            type="checkbox" 
            id="recurringIncome" 
            checked={isRecurring} 
            onChange={(e) => setIsRecurring(e.target.checked)} 
            className="w-4 h-4 text-green-600 rounded border-gray-300 focus:ring-green-500"
          />
          <label htmlFor="recurringIncome" className="text-sm font-medium text-dynamic-form">
            Jeden Monat automatisch wiederholen (z.B. Gehalt)
          </label>
        </div>
        <button type="submit" className="glass-button bg-green-500/80 text-white border-green-400/50 hover:bg-green-500/90 shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] hover:shadow-[0_6px_20px_rgba(34,197,94,0.23)] dark:bg-green-600/80 dark:border-green-500/50 mt-2">
          Hinzufügen
        </button>
      </form>
    </GlassCard>
  );
}
