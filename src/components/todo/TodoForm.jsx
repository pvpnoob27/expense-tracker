import React, { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import GlassCard from '../GlassCard';

const CATEGORIES = [
  { id: 'arbeit', label: 'Arbeit', color: 'bg-blue-500' },
  { id: 'persoenlich', label: 'Persönlich', color: 'bg-purple-500' },
  { id: 'einkaufen', label: 'Einkaufen', color: 'bg-amber-500' },
  { id: 'gesundheit', label: 'Gesundheit', color: 'bg-emerald-500' },
  { id: 'lernen', label: 'Lernen', color: 'bg-cyan-500' },
  { id: 'sonstiges', label: 'Sonstiges', color: 'bg-gray-500' },
];

const PRIORITIES = [
  { id: 'low', label: 'Niedrig', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30' },
  { id: 'medium', label: 'Mittel', color: 'text-amber-500 bg-amber-500/10 border-amber-500/30' },
  { id: 'high', label: 'Hoch', color: 'text-red-500 bg-red-500/10 border-red-500/30' },
];

// Timezone-safe date string
function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('arbeit');
  const [date, setDate] = useState(localDateStr(new Date()));
  const [priority, setPriority] = useState('medium');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringType, setRecurringType] = useState('daily');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const todo = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: title.trim(),
      category,
      date,
      priority,
      completed: false,
      isRecurring,
      recurringType: isRecurring ? recurringType : null,
      createdAt: new Date().toISOString(),
    };

    onAddTodo(todo, isRecurring);
    setTitle('');
    setDate(localDateStr(new Date()));
    setPriority('medium');
    setIsRecurring(false);
  };

  return (
    <GlassCard>
      <h3 className="text-lg font-bold text-dynamic-bold mb-5 flex items-center gap-2">
        <Plus size={20} className="text-emerald-500" />
        Neues Todo
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1.5">Titel</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Was muss erledigt werden?"
            className="glass-input w-full"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-2">Kategorie</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border
                  ${category === cat.id 
                    ? 'bg-white/80 dark:bg-white/10 border-white/80 dark:border-white/20 shadow-sm text-dynamic-bold scale-105' 
                    : 'bg-white/30 dark:bg-black/20 border-white/40 dark:border-white/5 text-dynamic-muted hover:bg-white/50 dark:hover:bg-white/5'
                  }
                `}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${cat.color}`} />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date & Priority Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-dynamic-form mb-1.5">Datum</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="glass-input w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dynamic-form mb-2">Priorität</label>
            <div className="flex gap-2">
              {PRIORITIES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border
                    ${priority === p.id 
                      ? `${p.color} border scale-105` 
                      : 'bg-white/30 dark:bg-black/20 border-white/40 dark:border-white/5 text-dynamic-muted hover:bg-white/50 dark:hover:bg-white/5'
                    }
                  `}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recurring */}
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-10 h-5 bg-gray-300/60 dark:bg-gray-600/60 rounded-full peer-checked:bg-emerald-500 transition-colors duration-300" />
              <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 peer-checked:translate-x-5" />
            </div>
            <div className="flex items-center gap-1.5">
              <RotateCcw size={14} className="text-dynamic-muted" />
              <span className="text-sm text-dynamic-form font-medium">Wiederkehrend</span>
            </div>
          </label>

          {isRecurring && (
            <div className="flex gap-2 pl-1 animate-[slideUpFade_0.3s_ease]">
              {[
                { id: 'daily', label: 'Täglich' },
                { id: 'weekly', label: 'Wöchentlich' },
                { id: 'monthly', label: 'Monatlich' },
              ].map(rt => (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => setRecurringType(rt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border
                    ${recurringType === rt.id 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 scale-105' 
                      : 'bg-white/30 dark:bg-black/20 border-white/40 dark:border-white/5 text-dynamic-muted hover:bg-white/50 dark:hover:bg-white/5'
                    }
                  `}
                >
                  {rt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="glass-button glass-button-primary w-full !bg-emerald-500/80 !border-emerald-400/50 !shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:!shadow-[0_6px_20px_rgba(16,185,129,0.23)] hover:!bg-emerald-500/90 py-2.5 text-sm"
        >
          <span className="flex items-center justify-center gap-2">
            <Plus size={16} />
            Todo hinzufügen
          </span>
        </button>
      </form>
    </GlassCard>
  );
}

export { CATEGORIES };
