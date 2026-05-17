import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import GlassCard from '../GlassCard';

const ATTEMPT_BG = {
  1: 'bg-emerald-500',
  2: 'bg-emerald-400',
  3: 'bg-yellow-400',
  4: 'bg-yellow-500',
  5: 'bg-orange-400',
  6: 'bg-orange-500',
  7: 'bg-red-500',
};

const DAY_NAMES = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const MONTH_NAMES = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];

function toDateStr(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function todayStr() {
  const d = new Date();
  return toDateStr(d.getFullYear(), d.getMonth(), d.getDate());
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Monday = 0, Sunday = 6
function getStartDayOfWeek(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export default function CalendarView({ players, scores, words }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };

  // Build a lookup: dateStr -> [{ playerName, attempts }]
  const scoresByDate = useMemo(() => {
    const map = {};
    const playerMap = {};
    players.forEach((p) => { playerMap[p.id] = p.name; });

    scores.forEach((s) => {
      if (!map[s.date]) map[s.date] = [];
      map[s.date].push({
        playerName: playerMap[s.playerId] || '?',
        attempts: s.attempts,
      });
    });

    // Sort each day's scores by attempts ascending
    Object.values(map).forEach((arr) => arr.sort((a, b) => a.attempts - b.attempts));
    return map;
  }, [players, scores]);

  const daysInMonth = getDaysInMonth(year, month);
  const startDay = getStartDayOfWeek(year, month);
  const todayDate = todayStr();

  // Build grid cells: leading empties + day cells
  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="space-y-4 tab-content">
      {/* Month navigation */}
      <GlassCard className="!p-3">
        <div className="flex items-center justify-between">
          <button onClick={prevMonth} className="glass-button !p-2 !rounded-lg">
            <ChevronLeft size={20} className="text-dynamic-muted" />
          </button>
          <h3 className="text-dynamic-bold font-bold text-lg tracking-tight">
            {MONTH_NAMES[month]} {year}
          </h3>
          <button onClick={nextMonth} className="glass-button !p-2 !rounded-lg">
            <ChevronRight size={20} className="text-dynamic-muted" />
          </button>
        </div>
      </GlassCard>

      {/* Calendar grid */}
      <GlassCard className="!p-3 sm:!p-4">
        {/* Day-of-week headers */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {DAY_NAMES.map((name) => (
            <div key={name} className="text-center text-[11px] font-bold text-dynamic-muted uppercase tracking-wider py-1">
              {name}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="min-h-[72px]" />;
            }

            const dateStr = toDateStr(year, month, day);
            const isToday = dateStr === todayDate;
            const dayScores = scoresByDate[dateStr] || [];

            return (
              <div
                key={day}
                className={`
                  min-h-[72px] rounded-xl p-1.5 transition-all duration-200
                  ${isToday
                    ? 'bg-amber-500/15 dark:bg-amber-500/10 ring-2 ring-amber-400/50'
                    : 'bg-white/20 dark:bg-white/[0.03] hover:bg-white/40 dark:hover:bg-white/[0.06]'
                  }
                `}
              >
                {/* Day number + word of the day */}
                <div className="flex items-center gap-1 mb-1">
                  <span className={`
                    text-xs font-bold
                    ${isToday ? 'text-amber-600 dark:text-amber-400' : 'text-dynamic-muted'}
                  `}>
                    {day}
                  </span>
                  {words[dateStr] && (
                    <span className="text-[8px] font-bold text-dynamic-muted/60 uppercase tracking-wider truncate">{words[dateStr]}</span>
                  )}
                </div>

                {/* Player scores */}
                <div className="space-y-0.5">
                  {dayScores.map((s, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1 group/entry"
                      title={`${s.playerName}: ${s.attempts <= 6 ? s.attempts + '/6' : 'X'}${words[dateStr] ? ' \u2013 ' + words[dateStr] : ''}`}
                    >
                      {/* Attempt badge */}
                      <span className={`
                        inline-block w-4 h-4 rounded text-[9px] font-bold text-white
                        leading-4 text-center flex-shrink-0
                        ${ATTEMPT_BG[s.attempts]}
                      `}>
                        {s.attempts <= 6 ? s.attempts : 'X'}
                      </span>
                      {/* Player name (truncated) */}
                      <span className="text-[10px] text-dynamic-muted truncate leading-tight">
                        {s.playerName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Legend */}
      <GlassCard className="!p-3">
        <div className="flex items-center gap-3 flex-wrap justify-center">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <div key={n} className="flex items-center gap-1">
              <span className={`w-4 h-4 rounded text-[9px] font-bold text-white leading-4 text-center ${ATTEMPT_BG[n]}`}>
                {n <= 6 ? n : 'X'}
              </span>
              <span className="text-[10px] text-dynamic-muted">
                {n <= 6 ? `${n} Versuch${n > 1 ? 'e' : ''}` : 'Verloren'}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
