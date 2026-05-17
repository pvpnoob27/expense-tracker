import React from 'react';
import { CheckCircle2, Clock, Flame, TrendingUp, AlertTriangle, CalendarCheck } from 'lucide-react';
import GlassCard from '../GlassCard';
import TodoList from './TodoList';
import { CATEGORIES } from './TodoForm';

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <GlassCard className="!p-4 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-2xl ${color} flex items-center justify-center flex-shrink-0`}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-dynamic-bold leading-tight">{value}</p>
        <p className="text-xs text-dynamic-muted font-medium">{label}</p>
        {sub && <p className="text-[10px] text-dynamic-muted mt-0.5">{sub}</p>}
      </div>
    </GlassCard>
  );
}

// Timezone-safe date string (local date, not UTC)
function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function TodoDashboard({ todos, onToggle, onDelete }) {
  const now = new Date();
  const today = localDateStr(now);
  const tomorrowDate = new Date(now);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = localDateStr(tomorrowDate);

  const todayTodos = todos.filter(t => t.date === today);
  const tomorrowTodos = todos.filter(t => t.date === tomorrow);
  const overdueTodos = todos.filter(t => t.date < today && !t.completed);
  
  const completedToday = todayTodos.filter(t => t.completed).length;
  const totalToday = todayTodos.length;
  const progressPercent = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  // Streak calculation - consecutive days with all todos completed
  const getStreak = () => {
    let streak = 0;
    const d = new Date();
    // If today has pending todos, start from yesterday
    if (todayTodos.length > 0 && completedToday < totalToday) {
      d.setDate(d.getDate() - 1);
    }
    for (let i = 0; i < 365; i++) {
      const dateStr = localDateStr(d);
      const dayTodos = todos.filter(t => t.date === dateStr);
      if (dayTodos.length > 0 && dayTodos.every(t => t.completed)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else if (dayTodos.length === 0) {
        d.setDate(d.getDate() - 1);
        continue;
      } else {
        break;
      }
    }
    return streak;
  };

  // Total completion rate
  const allCompleted = todos.filter(t => t.completed).length;
  const completionRate = todos.length > 0 ? Math.round((allCompleted / todos.length) * 100) : 0;

  // High priority pending
  const highPriority = todos.filter(t => t.priority === 'high' && !t.completed && t.date >= today);

  // Next 7 days upcoming
  const next7Date = new Date(now);
  next7Date.setDate(next7Date.getDate() + 7);
  const next7 = localDateStr(next7Date);
  const upcomingTodos = todos.filter(t => t.date > today && t.date <= next7 && !t.completed)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="space-y-6 tab-content">
      {/* Progress Ring + Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={CalendarCheck} 
          label="Heute" 
          value={`${completedToday}/${totalToday}`} 
          color="bg-emerald-500"
          sub={totalToday > 0 ? `${progressPercent}% erledigt` : 'Keine Todos'}
        />
        <StatCard 
          icon={Flame} 
          label="Streak" 
          value={`${getStreak()} Tage`} 
          color="bg-orange-500"
        />
        <StatCard 
          icon={TrendingUp} 
          label="Abschlussrate" 
          value={`${completionRate}%`} 
          color="bg-blue-500"
          sub={`${allCompleted} von ${todos.length}`}
        />
        <StatCard 
          icon={AlertTriangle} 
          label="Überfällig" 
          value={overdueTodos.length} 
          color={overdueTodos.length > 0 ? 'bg-red-500' : 'bg-gray-400'}
        />
      </div>

      {/* Today's Progress Bar */}
      {totalToday > 0 && (
        <GlassCard className="!p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-dynamic-bold">Tagesfortschritt</span>
            <span className="text-sm font-bold text-emerald-500">{progressPercent}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </GlassCard>
      )}

      {/* Overdue */}
      {overdueTodos.length > 0 && (
        <TodoList 
          todos={overdueTodos} 
          onToggle={onToggle} 
          onDelete={onDelete}
          title="Überfällig"
          showDate={true}
        />
      )}

      {/* Today's Todos */}
      <TodoList 
        todos={todayTodos.sort((a, b) => a.completed - b.completed)} 
        onToggle={onToggle} 
        onDelete={onDelete}
        title="Heute"
        emptyMessage="Keine Todos für heute – genieß den Tag!"
        showDate={false}
      />

      {/* Tomorrow */}
      {tomorrowTodos.length > 0 && (
        <TodoList 
          todos={tomorrowTodos} 
          onToggle={onToggle} 
          onDelete={onDelete}
          title="Morgen"
          showDate={false}
        />
      )}

      {/* Upcoming this week */}
      {upcomingTodos.length > 0 && (
        <TodoList 
          todos={upcomingTodos.slice(0, 8)} 
          onToggle={onToggle} 
          onDelete={onDelete}
          title="Nächste 7 Tage"
          showDate={true}
        />
      )}
    </div>
  );
}
