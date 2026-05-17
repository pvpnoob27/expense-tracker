import React from 'react';
import { LayoutDashboard, PlusCircle, CalendarDays, ListTodo } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function TodoSidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'add', label: 'Hinzufügen', icon: PlusCircle },
    { id: 'calendar', label: 'Kalender', icon: CalendarDays },
    { id: 'all', label: 'Alle Todos', icon: ListTodo },
  ];

  return (
    <GlassCard className="flex flex-row md:flex-col justify-between md:justify-start space-x-2 md:space-x-0 md:space-y-4 !p-3 sm:!p-4 sticky top-4 z-40">
      <div className="hidden md:block mb-4 px-2 text-center md:text-left">
        <h2 className="font-bold text-dynamic-main tracking-tight text-lg">Menü</h2>
      </div>
      
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col md:flex-row items-center space-y-1.5 md:space-y-0 md:space-x-3 p-3 rounded-xl transition-all duration-300 w-full text-left
              ${isActive 
                ? 'bg-emerald-500 text-white shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] transform md:translate-x-1' 
                : 'text-dynamic-muted hover:bg-white/50 dark:hover:bg-black/30 hover:text-dynamic-bold'
              }
            `}
          >
            <Icon size={20} className={isActive ? 'text-white' : 'text-gray-400'} />
            <span className={`text-[11px] md:text-sm font-medium ${isActive ? 'opacity-100' : 'opacity-80'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </GlassCard>
  );
}
