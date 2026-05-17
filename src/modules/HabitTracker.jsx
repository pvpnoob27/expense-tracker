import React from 'react';
import ModuleHeader from '../components/ModuleHeader';
import HabitForm from '../components/habit/HabitForm';
import HabitList from '../components/habit/HabitList';
import useHabits from '../hooks/useHabits';

export default function HabitTracker({ onBack }) {
  const { habits, addHabit, deleteHabit, toggleHabitDate } = useHabits();

  return (
    <div className="flex flex-col flex-1 module-enter max-w-4xl mx-auto w-full">
      <ModuleHeader title="Habit Tracker" onBack={onBack} />
      
      <main className="flex-1 w-full pb-10">
        <div className="mb-4">
          <p className="text-dynamic-muted text-sm md:text-base">
            Baue Routinen auf und verfolge deine Serien (Streaks) über die letzten 7 Tage.
          </p>
        </div>

        <HabitForm onAddHabit={addHabit} />
        
        <HabitList 
          habits={habits} 
          onToggleDate={toggleHabitDate} 
          onDelete={deleteHabit} 
        />
      </main>
    </div>
  );
}
