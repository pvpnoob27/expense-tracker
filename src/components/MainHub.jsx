import React from 'react';
import { Wallet, ClipboardList, Plus, GraduationCap, Activity, Gamepad2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const modules = [
  {
    id: 'finance',
    title: 'Finanztracker',
    description: 'Einnahmen & Ausgaben verwalten, Budgets setzen und Trends analysieren.',
    icon: Wallet,
    gradient: 'from-blue-500 to-cyan-400',
    shadowColor: 'rgba(59, 130, 246, 0.35)',
  },
  {
    id: 'todo',
    title: 'Aufgabenplaner',
    description: 'Todos verwalten, in Kategorien einteilen und im Kalender planen.',
    icon: ClipboardList,
    gradient: 'from-emerald-500 to-teal-400',
    shadowColor: 'rgba(16, 185, 129, 0.35)',
  },
  {
    id: 'study',
    title: 'Lernplaner',
    description: 'Prüfungen erfassen, automatische Lernpläne generieren und Materialien verwalten.',
    icon: GraduationCap,
    gradient: 'from-violet-500 to-purple-400',
    shadowColor: 'rgba(139, 92, 246, 0.35)',
  },
  {
    id: 'habit',
    title: 'Habit Tracker',
    description: 'Gewohnheiten aufbauen, tracken und Motivations-Serien aufrechterhalten.',
    icon: Activity,
    gradient: 'from-rose-500 to-pink-400',
    shadowColor: 'rgba(244, 63, 94, 0.35)',
  },
  {
    id: 'wordle',
    title: 'Wordle Tracker',
    description: 'Wordle-Ergebnisse tracken, Tages-Rankings sehen und Head-to-Head vergleichen.',
    icon: Gamepad2,
    gradient: 'from-amber-500 to-yellow-400',
    shadowColor: 'rgba(245, 158, 11, 0.35)',
  },
  // Platzhalter: weitere Module kommen hier hin
];

export default function MainHub({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 min-h-[70vh] module-enter">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold text-dynamic-gradient tracking-tight pb-2">
          Smarttracker
        </h1>
        <p className="text-dynamic-muted font-medium mt-2 tracking-wide text-base md:text-lg">
          Wähle ein Modul um loszulegen
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl px-4">
        {modules.map(mod => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.id}
              onClick={() => onNavigate(mod.id)}
              className="group text-left h-full"
            >
              <GlassCard className="!p-0 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] cursor-pointer h-full flex flex-col">
                {/* Gradient header */}
                <div className={`bg-gradient-to-br ${mod.gradient} p-6 pb-5 relative overflow-hidden`}>
                  {/* Decorative circles */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10 blur-sm" />
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10 blur-sm" />
                  
                  <div 
                    className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300"
                    style={{ boxShadow: `0 8px 24px ${mod.shadowColor}` }}
                  >
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {mod.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="p-5 pt-4 flex-1 flex flex-col">
                  <p className="text-dynamic-muted text-sm leading-relaxed">
                    {mod.description}
                  </p>
                  <div className="mt-auto pt-4 flex items-center gap-1.5 text-sm font-semibold text-blue-500 dark:text-blue-400 group-hover:gap-2.5 transition-all duration-300">
                    Öffnen
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </GlassCard>
            </button>
          );
        })}

        {/* "Kommt bald" Platzhalter-Karte */}
        <div className="group text-left opacity-50 cursor-default">
          <GlassCard className="!p-0 overflow-hidden border-dashed !border-2">
            <div className="bg-gray-400/10 dark:bg-gray-600/10 p-6 pb-5 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-gray-400/20 dark:bg-gray-500/20 flex items-center justify-center mb-3">
                <Plus size={28} className="text-dynamic-muted" />
              </div>
              <h3 className="text-xl font-bold text-dynamic-muted tracking-tight">
                Kommt bald
              </h3>
            </div>
            <div className="p-5 pt-4">
              <p className="text-dynamic-muted text-sm leading-relaxed">
                Weitere Module werden hinzugefügt...
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
