import React from 'react';
import { Check, Trash2, RotateCcw } from 'lucide-react';
import GlassCard from '../GlassCard';
import { CATEGORIES } from './TodoForm';

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

const PRIORITY_BG = {
  high: 'bg-red-500/[0.07] border-red-500/20 dark:bg-red-500/[0.12] dark:border-red-500/20',
  medium: 'bg-amber-500/[0.07] border-amber-400/20 dark:bg-amber-500/[0.10] dark:border-amber-500/15',
  low: 'bg-emerald-500/[0.07] border-emerald-500/20 dark:bg-emerald-500/[0.10] dark:border-emerald-500/15',
};

export default function TodoList({ todos, onToggle, onDelete, title = 'Todos', emptyMessage = 'Keine Todos vorhanden', showDate = true }) {
  if (todos.length === 0) {
    return (
      <GlassCard>
        <h3 className="text-lg font-bold text-dynamic-bold mb-4">{title}</h3>
        <p className="text-dynamic-muted text-sm text-center py-8">{emptyMessage}</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <h3 className="text-lg font-bold text-dynamic-bold mb-4">{title}</h3>
      <div className="space-y-2">
        {todos.map((todo, index) => {
          const cat = CATEGORY_MAP[todo.category] || CATEGORY_MAP['sonstiges'];
          const priorityStyle = todo.completed ? '' : (PRIORITY_BG[todo.priority] || PRIORITY_BG.medium);
          return (
            <div
              key={todo.id}
              className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 border
                ${todo.completed 
                  ? 'bg-white/20 dark:bg-white/5 border-white/20 dark:border-white/5 opacity-60' 
                  : `${priorityStyle} hover:shadow-sm`
                }
              `}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              {/* Checkbox */}
              <button
                onClick={() => onToggle(todo.id)}
                className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300
                  ${todo.completed 
                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                    : 'border-gray-300 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500'
                  }
                `}
              >
                {todo.completed && <Check size={14} strokeWidth={3} />}
              </button>

              {/* Category dot */}
              <span className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${cat.color}`} />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate transition-all duration-300 ${todo.completed ? 'line-through text-dynamic-muted' : 'text-dynamic-bold'}`}>
                  {todo.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-dynamic-muted">{cat.label}</span>
                  {showDate && (
                    <>
                      <span className="text-dynamic-muted text-[10px]">•</span>
                      <span className="text-[11px] text-dynamic-muted">
                        {new Date(todo.date + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}
                      </span>
                    </>
                  )}
                  {todo.isRecurring && (
                    <>
                      <span className="text-dynamic-muted text-[10px]">•</span>
                      <RotateCcw size={10} className="text-emerald-500" />
                    </>
                  )}
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => onDelete(todo.id)}
                className="flex-shrink-0 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-all duration-200"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
