import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import MainHub from './components/MainHub';
import FinanceTracker from './modules/FinanceTracker';
import TodoTracker from './modules/TodoTracker';
import StudyTracker from './modules/StudyTracker';
import HabitTracker from './modules/HabitTracker';
import WordleTracker from './modules/WordleTracker';

function App() {
  const [activeModule, setActiveModule] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const navigateTo = (moduleId) => {
    setActiveModule(moduleId);
  };

  const navigateHome = () => {
    setActiveModule(null);
  };

  const handleImportToTodos = (newTodo) => {
    try {
      const saved = localStorage.getItem('todos');
      const todos = saved ? JSON.parse(saved) : [];
      const todoWithId = {
        ...newTodo,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        completed: false,
        isRecurring: false,
        createdAt: new Date().toISOString(),
      };
      todos.push(todoWithId);
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (e) {
      console.error('Error importing todo', e);
    }
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'finance':
        return <FinanceTracker onBack={navigateHome} />;
      case 'todo':
        return <TodoTracker onBack={navigateHome} />;
      case 'study':
        return <StudyTracker onBack={navigateHome} onImportToTodos={handleImportToTodos} />;
      case 'habit':
        return <HabitTracker onBack={navigateHome} />;
      case 'wordle':
        return <WordleTracker onBack={navigateHome} />;
      // Weitere Module hier hinzufügen
      default:
        return <MainHub onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen py-6 md:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col">
      {/* Dark mode toggle - always visible */}
      <div className="absolute right-6 top-6 z-50">
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-3 glass-button rounded-full !px-3"
          title="Toggle Dark Mode"
        >
          {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-indigo-500" />}
        </button>
      </div>

      {renderModule()}
    </div>
  );
}

export default App;
