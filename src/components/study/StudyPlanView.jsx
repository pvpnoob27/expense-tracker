import React from 'react';
import { CheckCircle2, Send, Download, Trash2 } from 'lucide-react';
import GlassCard from '../GlassCard';
import { SUBJECTS } from './StudyEventForm';

const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

export default function StudyPlanView({ sessions, events, onToggleSession, onExportToTodo }) {
  if (sessions.length === 0) {
    return (
      <GlassCard>
        <h3 className="text-lg font-bold text-dynamic-bold mb-4">Lernplan</h3>
        <p className="text-dynamic-muted text-sm text-center py-8">Noch kein Lernplan generiert. Erstelle ein Ereignis!</p>
      </GlassCard>
    );
  }

  // Group by date
  const grouped = sessions.reduce((acc, session) => {
    if (!acc[session.date]) acc[session.date] = [];
    acc[session.date].push(session);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort();

  return (
    <div className="space-y-6 tab-content">
      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-dynamic-bold">Dein Lernplan</h3>
          <span className="text-sm font-medium text-dynamic-muted bg-white/20 dark:bg-white/5 px-3 py-1 rounded-full">
            {sessions.filter(s => s.completed).length} / {sessions.length} erledigt
          </span>
        </div>

        <div className="space-y-6">
          {dates.map(date => {
            const daySessions = grouped[date].sort((a, b) => a.completed - b.completed);
            const dateObj = new Date(date + 'T12:00:00');
            const isPast = date < new Date().toISOString().split('T')[0];
            const isToday = date === new Date().toISOString().split('T')[0];

            return (
              <div key={date} className="relative pl-4 border-l-2 border-violet-500/20 dark:border-violet-500/30">
                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white dark:border-[#121212]
                  ${isToday ? 'bg-violet-500' : isPast ? 'bg-gray-400' : 'bg-violet-300 dark:bg-violet-700'}
                `} />
                <h4 className={`text-sm font-bold mb-3 ${isToday ? 'text-violet-500' : isPast ? 'text-dynamic-muted' : 'text-dynamic-bold'}`}>
                  {isToday ? 'Heute, ' : ''}{dateObj.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long' })}
                </h4>
                
                <div className="space-y-2">
                  {daySessions.map(session => {
                    const event = events.find(e => e.id === session.eventId);
                    const subj = event ? SUBJECT_MAP[event.subject] : null;

                    return (
                      <div
                        key={session.id}
                        className={`group flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl transition-all duration-300 border
                          ${session.completed 
                            ? 'bg-white/20 dark:bg-white/5 border-white/20 dark:border-white/5 opacity-60' 
                            : 'hover:border-violet-400/50 hover:shadow-sm bg-white/30 dark:bg-white/5 border-white/40 dark:border-white/10'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <button
                            onClick={() => onToggleSession(session.id)}
                            className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300
                              ${session.completed 
                                ? 'bg-violet-500 border-violet-500 text-white' 
                                : 'border-gray-300 dark:border-gray-600 hover:border-violet-400'
                              }
                            `}
                          >
                            {session.completed && <CheckCircle2 size={14} strokeWidth={3} />}
                          </button>
                          
                          {subj && <span className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${subj.color}`} />}
                          
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${session.completed ? 'line-through text-dynamic-muted' : 'text-dynamic-bold'}`}>
                              {session.title}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              {event && <span className="text-[11px] text-dynamic-muted font-medium">{event.title}</span>}
                              {session.topic && (
                                <>
                                  <span className="text-dynamic-muted text-[10px]">•</span>
                                  <span className="text-[11px] text-dynamic-muted truncate">{session.topic}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {!session.completed && !session.exportedToTodo && (
                          <button
                            onClick={() => onExportToTodo(session)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors self-start sm:self-auto sm:opacity-0 group-hover:opacity-100"
                            title="In Todoliste exportieren"
                          >
                            <Send size={14} />
                            In Todos
                          </button>
                        )}
                        {session.exportedToTodo && (
                          <span className="text-[10px] font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md self-start sm:self-auto">
                            Exportiert
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
