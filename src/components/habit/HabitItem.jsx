import React from 'react';
import { Check, Flame, Trophy, Trash2 } from 'lucide-react';
import GlassCard from '../GlassCard';
import { calculateCurrentStreak, calculateBestStreak } from '../../utils/habitUtils';

export default function HabitItem({ habit, currentWeek, onToggleDate, onDelete }) {
  const currentStreak = calculateCurrentStreak(habit.completedDates);
  const bestStreak = calculateBestStreak(habit.completedDates);

  return (
    <GlassCard className="!p-5 relative group transition-all duration-300 hover:shadow-md hover:border-rose-400/30">
      
      {/* Delete Button (visible on hover) */}
      <button
        onClick={() => onDelete(habit.id)}
        className="absolute top-4 right-4 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-all duration-200"
        title="Gewohnheit löschen"
      >
        <Trash2 size={16} />
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Habit Info & Stats */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-dynamic-bold mb-3 pr-8 truncate">
            {habit.name}
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400">
              <Flame size={14} className={currentStreak > 0 ? "text-orange-500" : "text-gray-400"} />
              <span className="text-xs font-bold">{currentStreak} Tag{currentStreak !== 1 ? 'e' : ''}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400">
              <Trophy size={14} className="text-yellow-500" />
              <span className="text-xs font-bold">Best: {bestStreak}</span>
            </div>
          </div>
        </div>

        {/* 7-Day Grid */}
        <div className="flex items-center gap-2 sm:gap-3 self-center md:self-auto">
          {currentWeek.map((day) => {
            const isCompleted = habit.completedDates.includes(day.dateStr);
            
            return (
              <div key={day.dateStr} className="flex flex-col items-center gap-1.5">
                <span className={`text-[10px] font-medium ${day.isToday ? 'text-rose-500 font-bold' : day.isFuture ? 'text-gray-500/50' : 'text-dynamic-muted'}`}>
                  {day.dayLabel}
                </span>
                <button
                  onClick={() => !day.isFuture && onToggleDate(habit.id, day.dateStr)}
                  disabled={day.isFuture}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2
                    ${isCompleted 
                      ? 'bg-rose-500 border-rose-500 text-white shadow-[0_2px_10px_rgba(244,63,94,0.4)] scale-110' 
                      : day.isFuture
                        ? 'bg-transparent border-white/10 dark:border-white/5 opacity-30 cursor-not-allowed'
                        : 'bg-white/30 dark:bg-black/20 border-white/40 dark:border-white/10 hover:border-rose-400/50 hover:bg-white/50 dark:hover:bg-white/5'
                    }
                  `}
                  title={day.dateStr}
                >
                  {isCompleted && <Check size={18} strokeWidth={3} />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}
