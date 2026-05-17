import React, { useState } from 'react';
import GlassCard from './GlassCard';

export default function ExpenseForm({ onAddExpense }) {
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Sonstiges');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isRecurring, setIsRecurring] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !title) return;

    onAddExpense({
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
      <h2 className="text-xl font-semibold mb-5 text-dynamic-main">Neue Ausgabe</h2>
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
            placeholder="z.B. Mittagessen"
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
            <option value="Lebensmittel">Lebensmittel</option>
            <option value="Miete">Miete</option>
            <option value="Mobilität">Mobilität</option>
            <option value="Unterhaltung">Unterhaltung</option>
            <option value="Abonnements">Abonnements</option>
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
            id="recurring" 
            checked={isRecurring} 
            onChange={(e) => setIsRecurring(e.target.checked)} 
            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
          />
          <label htmlFor="recurring" className="text-sm font-medium text-dynamic-form">
            Jeden Monat automatisch wiederholen (Abo)
          </label>
        </div>
        <button type="submit" className="glass-button glass-button-primary mt-2">
          Hinzufügen
        </button>
      </form>
    </GlassCard>
  );
}
