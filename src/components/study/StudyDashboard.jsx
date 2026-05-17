import React from 'react';
import { GraduationCap, BookOpen, Clock, TrendingUp, CalendarCheck, CheckCircle2 } from 'lucide-react';
import GlassCard from '../GlassCard';
import { SUBJECTS } from './StudyEventForm';

const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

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

function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function StudyDashboard({ events, sessions, onToggleSession }) {
  const today = localDateStr(new Date());

  // Upcoming events (sorted by date)
  const upcomingEvents = events
    .filter(e => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  // Today's sessions
  const todaySessions = sessions.filter(s => s.date === today);
  const todayCompleted = todaySessions.filter(s => s.completed).length;

  // Overall progress
  const totalSessions = sessions.length;
  const completedSessions = sessions.filter(s => s.completed).length;
  const overallPercent = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;

  // Next exam countdown
  const nextEvent = upcomingEvents[0];
  const daysUntilNext = nextEvent 
    ? Math.ceil((new Date(nextEvent.date + 'T00:00:00') - new Date(today + 'T00:00:00')) / (1000 * 60 * 60 * 24))
    : null;

  // Overdue sessions (past date, not completed)
  const overdueSessions = sessions.filter(s => s.date < today && !s.completed);

  return (
    <div className="space-y-6 tab-content">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={GraduationCap}
          label="Anstehende Prüfungen"
          value={upcomingEvents.length}
          color="bg-violet-500"
        />
        <StatCard
          icon={BookOpen}
          label="Heute lernen"
          value={`${todayCompleted}/${todaySessions.length}`}
          color="bg-blue-500"
          sub={todaySessions.length > 0 ? `${Math.round((todayCompleted / todaySessions.length) * 100)}% erledigt` : 'Keine Sessions'}
        />
        <StatCard
          icon={TrendingUp}
          label="Gesamtfortschritt"
          value={`${overallPercent}%`}
          color="bg-emerald-500"
          sub={`${completedSessions} von ${totalSessions}`}
        />
        <StatCard
          icon={Clock}
          label={nextEvent ? 'Nächste Prüfung' : 'Keine Prüfung'}
          value={daysUntilNext !== null ? `${daysUntilNext} Tage` : '--'}
          color={daysUntilNext !== null && daysUntilNext <= 3 ? 'bg-red-500' : 'bg-amber-500'}
          sub={nextEvent ? nextEvent.title : undefined}
        />
      </div>

      {/* Today's progress bar */}
      {todaySessions.length > 0 && (
        <GlassCard className="!p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-dynamic-bold">Tagesfortschritt</span>
            <span className="text-sm font-bold text-violet-500">{Math.round((todayCompleted / todaySessions.length) * 100)}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-violet-400 to-violet-600 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${(todayCompleted / todaySessions.length) * 100}%` }}
            />
          </div>
        </GlassCard>
      )}

      {/* Overdue sessions warning */}
      {overdueSessions.length > 0 && (
        <GlassCard className="!p-4 border-red-500/30 bg-red-500/5">
          <h3 className="text-sm font-bold text-red-500 mb-3 flex items-center gap-2">
            <Clock size={16} />
            Überfällige Lernsessions ({overdueSessions.length})
          </h3>
          <div className="space-y-2">
            {overdueSessions.slice(0, 5).map(session => (
              <div key={session.id} className="flex items-center gap-3 p-2 rounded-xl bg-white/20 dark:bg-white/5">
                <button
                  onClick={() => onToggleSession(session.id)}
                  className="flex-shrink-0 w-5 h-5 rounded-md border-2 border-red-300 dark:border-red-600 hover:border-red-500 transition-colors"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-dynamic-bold truncate">{session.title}</p>
                  <p className="text-[11px] text-dynamic-muted">
                    {new Date(session.date + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Today's sessions */}
      <GlassCard>
        <h3 className="text-lg font-bold text-dynamic-bold mb-4 flex items-center gap-2">
          <CalendarCheck size={18} className="text-violet-500" />
          Heutige Lernsessions
        </h3>
        {todaySessions.length === 0 ? (
          <p className="text-dynamic-muted text-sm text-center py-8">Keine Lernsessions für heute geplant</p>
        ) : (
          <div className="space-y-2">
            {todaySessions.sort((a, b) => a.completed - b.completed).map(session => {
              const event = events.find(e => e.id === session.eventId);
              const subj = event ? SUBJECT_MAP[event.subject] : null;
              return (
                <div
                  key={session.id}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 border
                    ${session.completed 
                      ? 'bg-white/20 dark:bg-white/5 border-white/20 dark:border-white/5 opacity-60' 
                      : 'bg-violet-500/[0.07] border-violet-500/20 dark:bg-violet-500/[0.10] dark:border-violet-500/15'
                    }
                  `}
                >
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
                    {session.topic && <p className="text-[11px] text-dynamic-muted">{session.topic}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>

      {/* Upcoming events */}
      {upcomingEvents.length > 0 && (
        <GlassCard>
          <h3 className="text-lg font-bold text-dynamic-bold mb-4 flex items-center gap-2">
            <GraduationCap size={18} className="text-violet-500" />
            Anstehende Prüfungen
          </h3>
          <div className="space-y-3">
            {upcomingEvents.slice(0, 5).map(event => {
              const subj = SUBJECT_MAP[event.subject] || SUBJECT_MAP['sonstiges'];
              const eventSessions = sessions.filter(s => s.eventId === event.id);
              const eventCompleted = eventSessions.filter(s => s.completed).length;
              const eventPercent = eventSessions.length > 0 ? Math.round((eventCompleted / eventSessions.length) * 100) : 0;
              const daysLeft = Math.ceil((new Date(event.date + 'T00:00:00') - new Date(today + 'T00:00:00')) / (1000 * 60 * 60 * 24));

              return (
                <div key={event.id} className="p-3 rounded-xl bg-white/20 dark:bg-white/5 border border-white/30 dark:border-white/5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`w-3 h-3 rounded-full ${subj.color}`} />
                    <span className="text-sm font-bold text-dynamic-bold flex-1 truncate">{event.title}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${daysLeft <= 3 ? 'bg-red-500/10 text-red-500' : daysLeft <= 7 ? 'bg-amber-500/10 text-amber-500' : 'bg-violet-500/10 text-violet-500'}`}>
                      {daysLeft} {daysLeft === 1 ? 'Tag' : 'Tage'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-violet-400 to-violet-600 rounded-full transition-all duration-500"
                        style={{ width: `${eventPercent}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-dynamic-muted font-medium w-10 text-right">{eventPercent}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
