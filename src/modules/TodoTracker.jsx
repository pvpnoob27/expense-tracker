import React, { useState, useEffect } from 'react';
import ModuleHeader from '../components/ModuleHeader';
import TodoSidebar from '../components/todo/TodoSidebar';
import TodoForm from '../components/todo/TodoForm';
import TodoDashboard from '../components/todo/TodoDashboard';
import TodoCalendar from '../components/todo/TodoCalendar';
import TodoList from '../components/todo/TodoList';

export default function TodoTracker({ onBack }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [recurringTodos, setRecurringTodos] = useState(() => {
    const saved = localStorage.getItem('recurringTodos');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('recurringTodos', JSON.stringify(recurringTodos));
  }, [recurringTodos]);

  // Timezone-safe date string
  const localDateStr = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  // Process recurring todos
  useEffect(() => {
    const todayStr = localDateStr(new Date());
    const lastProcessed = localStorage.getItem('todosLastProcessed');
    
    if (lastProcessed !== todayStr && recurringTodos.length > 0) {
      const today = new Date();
      const newTodos = [];

      recurringTodos.forEach(rt => {
        // Check if this recurring todo already exists for today
        const alreadyExists = todos.some(t => 
          t.recurringSourceId === rt.id && t.date === todayStr
        );
        
        if (!alreadyExists) {
          let shouldCreate = false;
          
          if (rt.recurringType === 'daily') {
            shouldCreate = true;
          } else if (rt.recurringType === 'weekly') {
            // Same day of week as original
            const origDay = new Date(rt.originalDate).getDay();
            shouldCreate = today.getDay() === origDay;
          } else if (rt.recurringType === 'monthly') {
            // Same day of month as original
            const origDate = new Date(rt.originalDate).getDate();
            shouldCreate = today.getDate() === origDate;
          }

          if (shouldCreate) {
            newTodos.push({
              id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              title: rt.title,
              category: rt.category,
              date: todayStr,
              priority: rt.priority,
              completed: false,
              isRecurring: true,
              recurringType: rt.recurringType,
              recurringSourceId: rt.id,
              createdAt: new Date().toISOString(),
            });
          }
        }
      });

      if (newTodos.length > 0) {
        setTodos(prev => [...newTodos, ...prev]);
      }
      localStorage.setItem('todosLastProcessed', todayStr);
    }
  }, [recurringTodos, todos]);

  const addTodo = (todo, isRecurring) => {
    setTodos(prev => [todo, ...prev]);
    
    if (isRecurring) {
      const recurringEntry = {
        id: 'rec_' + todo.id,
        title: todo.title,
        category: todo.category,
        priority: todo.priority,
        recurringType: todo.recurringType,
        originalDate: todo.date,
      };
      setRecurringTodos(prev => [...prev, recurringEntry]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    // If it's a recurring todo, also remove the recurring source
    if (todo && todo.recurringSourceId) {
      setRecurringTodos(prev => prev.filter(r => r.id !== todo.recurringSourceId));
    }
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  // Sort todos: pending first, then by date, then by priority
  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    const pOrder = { high: 0, medium: 1, low: 2 };
    return (pOrder[a.priority] || 1) - (pOrder[b.priority] || 1);
  });

  return (
    <div className="flex flex-col flex-1 module-enter">
      <ModuleHeader title="Aufgabenplaner" onBack={onBack} />

      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 flex-1">
        {/* Sidebar */}
        <div className="md:w-64 flex-shrink-0">
          <TodoSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-full min-w-0">
          {activeTab === 'dashboard' && (
            <TodoDashboard 
              todos={sortedTodos} 
              onToggle={toggleTodo} 
              onDelete={deleteTodo} 
            />
          )}

          {activeTab === 'add' && (
            <div className="grid grid-cols-1 gap-8 tab-content">
              <TodoForm onAddTodo={addTodo} />
            </div>
          )}

          {activeTab === 'calendar' && (
            <TodoCalendar 
              todos={todos} 
              onToggle={toggleTodo} 
              onDelete={deleteTodo} 
            />
          )}

          {activeTab === 'all' && (
            <div className="tab-content">
              <TodoList 
                todos={sortedTodos} 
                onToggle={toggleTodo} 
                onDelete={deleteTodo}
                title={`Alle Todos (${todos.length})`}
                emptyMessage="Noch keine Todos erstellt"
                showDate={true}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
