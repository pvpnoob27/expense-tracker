import React from 'react';
import HabitItem from './HabitItem';
import { getCurrentWeek } from '../../utils/habitUtils';

export default function HabitList({ habits, onToggleDate, onDelete }) {
  if (habits.length === 0) {
    return (
      <div className="text-center py-16 bg-white/20 dark:bg-white/5 rounded-3xl border border-white/30 dark:border-white/5 backdrop-blur-md">
        <p className="text-dynamic-muted text-lg font-medium">Keine Gewohnheiten gefunden.</p>
        <p className="text-dynamic-muted text-sm mt-2">Füge oben deine erste Gewohnheit hinzu!</p>
      </div>
    );
  }

  // Get the array of the current week (Monday to Sunday) once for all items
  const currentWeek = getCurrentWeek();

  return (
    <div className="space-y-4">
      {habits.map((habit) => (
        <HabitItem 
          key={habit.id} 
          habit={habit} 
          currentWeek={currentWeek}
          onToggleDate={onToggleDate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
