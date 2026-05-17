import { useState, useEffect } from 'react';
import { localDateStr } from '../utils/habitUtils';

export default function useHabits() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  // Sync to localStorage whenever habits change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = (name) => {
    if (!name.trim()) return;
    
    const newHabit = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name: name.trim(),
      createdAt: localDateStr(new Date()),
      completedDates: [],
    };
    
    setHabits(prev => [...prev, newHabit]);
  };

  const deleteHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const toggleHabitDate = (id, dateStr) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== id) return habit;
      
      const isCompleted = habit.completedDates.includes(dateStr);
      let newDates;
      
      if (isCompleted) {
        // Remove date (uncheck)
        newDates = habit.completedDates.filter(d => d !== dateStr);
      } else {
        // Add date (check)
        newDates = [...habit.completedDates, dateStr];
      }
      
      return { ...habit, completedDates: newDates };
    }));
  };

  return {
    habits,
    addHabit,
    deleteHabit,
    toggleHabitDate
  };
}
