import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function HabitForm({ onAddHabit }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddHabit(name);
    setName('');
  };

  return (
    <GlassCard className="mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label htmlFor="habitName" className="block text-sm font-medium text-dynamic-form mb-1.5">
            Neue Gewohnheit
          </label>
          <input
            id="habitName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="z.B. 30 Minuten Lesen"
            className="glass-input w-full"
            autoComplete="off"
            required
          />
        </div>
        <button
          type="submit"
          disabled={!name.trim()}
          className="glass-button glass-button-primary w-full sm:w-auto !bg-rose-500/80 !border-rose-400/50 !shadow-[0_4px_14px_0_rgba(244,63,94,0.39)] hover:!shadow-[0_6px_20px_rgba(244,63,94,0.23)] hover:!bg-rose-500/90 py-2.5 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="flex items-center justify-center gap-2">
            <Plus size={18} />
            Hinzufügen
          </span>
        </button>
      </form>
    </GlassCard>
  );
}
