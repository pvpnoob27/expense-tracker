import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, Trash2, RotateCcw } from 'lucide-react';
import GlassCard from '../GlassCard';
import { CATEGORIES } from './TodoForm';

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const WEEKDAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

const PRIORITY_BG = {
  high: 'bg-red-500/[0.07] border-red-500/20 dark:bg-red-500/[0.12] dark:border-red-500/20',
  medium: 'bg-amber-500/[0.07] border-amber-400/20 dark:bg-amber-500/[0.10] dark:border-amber-500/15',
  low: 'bg-emerald-500/[0.07] border-emerald-500/20 dark:bg-emerald-500/[0.10] dark:border-emerald-500/15',
};

// Timezone-safe date string (local date, not UTC)
function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getMonthDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  
  // Monday = 0, Sunday = 6
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;
  
  const days = [];
  
  // Previous month padding
  const prevMonthLast = new Date(year, month, 0).getDate();
  for (let i = startDay - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevMonthLast - i);
    days.push({ date: d, isCurrentMonth: false });
  }
  
  // Current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ date: new Date(year, month, i), isCurrentMonth: true });
  }
  
  // Next month padding
  const remaining = 42 - days.length; // 6 rows
  for (let i = 1; i <= remaining; i++) {
    days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
  }
  
  return days;
}

export default function TodoCalendar({ todos, onToggle, onDelete }) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState(localDateStr(now));

  const days = getMonthDays(viewYear, viewMonth);
  const todayStr = localDateStr(now);

  // Tomorrow string (timezone-safe)
  const tomorrowDate = new Date(now);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = localDateStr(tomorrowDate);

  // Group todos by date
  const todosByDate = {};
  todos.forEach(t => {
    if (!todosByDate[t.date]) todosByDate[t.date] = [];
    todosByDate[t.date].push(t);
  });

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const goToToday = () => {
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    setSelectedDate(todayStr);
  };

  const selectedTodos = todosByDate[selectedDate] || [];

  return (
    <div className="space-y-6 tab-content">
      <GlassCard>
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-5">
          <button onClick={prevMonth} className="glass-button !p-2 !rounded-full">
            <ChevronLeft size={18} className="text-dynamic-muted" />
          </button>
          <div className="text-center">
            <h3 className="text-lg font-bold text-dynamic-bold">
              {MONTHS[viewMonth]} {viewYear}
            </h3>
            {(viewYear !== now.getFullYear() || viewMonth !== now.getMonth()) && (
              <button 
                onClick={goToToday}
                className="text-[11px] text-emerald-500 font-medium hover:underline mt-0.5"
              >
                Heute anzeigen
              </button>
            )}
          </div>
          <button onClick={nextMonth} className="glass-button !p-2 !rounded-full">
            <ChevronRight size={18} className="text-dynamic-muted" />
          </button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {WEEKDAYS.map(day => (
            <div key={day} className="text-center text-[11px] font-semibold text-dynamic-muted py-1">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, i) => {
            const ds = localDateStr(day.date);
            const dayTodos = todosByDate[ds] || [];
            const isToday = ds === todayStr;
            const isSelected = ds === selectedDate;
            const hasCompleted = dayTodos.some(t => t.completed);
            const hasPending = dayTodos.some(t => !t.completed);
            const hasHigh = dayTodos.some(t => t.priority === 'high' && !t.completed);
            
            return (
              <button
                key={i}
                onClick={() => setSelectedDate(ds)}
                className={`relative flex flex-col items-center py-2 px-1 rounded-xl transition-all duration-200 min-h-[52px]
                  ${!day.isCurrentMonth ? 'opacity-30' : ''}
                  ${isSelected 
                    ? 'bg-emerald-500 text-white shadow-[0_4px_14px_0_rgba(16,185,129,0.35)]' 
                    : isToday 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30' 
                      : 'hover:bg-white/50 dark:hover:bg-white/10 text-dynamic-main'
                  }
                `}
              >
                <span className={`text-sm font-semibold ${isSelected ? 'text-white' : ''}`}>
                  {day.date.getDate()}
                </span>
                
                {/* Todo dots */}
                {dayTodos.length > 0 && (
                  <div className="flex gap-0.5 mt-1">
                    {hasPending && (
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white/80' : hasHigh ? 'bg-red-400' : 'bg-amber-400'}`} />
                    )}
                    {hasCompleted && (
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white/50' : 'bg-emerald-400'}`} />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* Selected Day Detail */}
      <GlassCard>
        <h3 className="text-lg font-bold text-dynamic-bold mb-4">
          {selectedDate === todayStr ? 'Heute' : 
           selectedDate === tomorrowStr ? 'Morgen' :
           new Date(selectedDate + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
          }
          <span className="text-sm font-normal text-dynamic-muted ml-2">
            {selectedTodos.length} {selectedTodos.length === 1 ? 'Todo' : 'Todos'}
          </span>
        </h3>
        
        {selectedTodos.length === 0 ? (
          <p className="text-dynamic-muted text-sm text-center py-8">
            Keine Todos für diesen Tag
          </p>
        ) : (
          <div className="space-y-2">
            {selectedTodos
              .sort((a, b) => a.completed - b.completed)
              .map((todo) => {
                const cat = CATEGORY_MAP[todo.category] || CATEGORY_MAP['sonstiges'];
                const priorityStyle = todo.completed ? '' : (PRIORITY_BG[todo.priority] || PRIORITY_BG.medium);
                return (
                  <div
                    key={todo.id}
                    className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 border
                      ${todo.completed 
                        ? 'bg-white/20 dark:bg-white/5 border-white/20 dark:border-white/5 opacity-60' 
                        : `${priorityStyle}`
                      }
                    `}
                  >
                    <button
                      onClick={() => onToggle(todo.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300
                        ${todo.completed 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'border-gray-300 dark:border-gray-600 hover:border-emerald-400'
                        }
                      `}
                    >
                      {todo.completed && <Check size={14} strokeWidth={3} />}
                    </button>

                    <span className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${cat.color}`} />

                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${todo.completed ? 'line-through text-dynamic-muted' : 'text-dynamic-bold'}`}>
                        {todo.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-dynamic-muted">{cat.label}</span>
                        {todo.isRecurring && (
                          <>
                            <span className="text-dynamic-muted text-[10px]">•</span>
                            <RotateCcw size={10} className="text-emerald-500" />
                          </>
                        )}
                      </div>
                    </div>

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
        )}
      </GlassCard>
    </div>
  );
}
