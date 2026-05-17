import React, { useState, useMemo } from 'react';
import { Calendar, Trophy, Minus, Trash2 } from 'lucide-react';
import GlassCard from '../GlassCard';

const ATTEMPT_COLORS = {
  1: 'from-emerald-500 to-emerald-400',
  2: 'from-emerald-400 to-green-400',
  3: 'from-yellow-400 to-amber-400',
  4: 'from-yellow-500 to-amber-500',
  5: 'from-orange-400 to-orange-500',
  6: 'from-orange-500 to-red-400',
  7: 'from-red-500 to-red-600',
};

const RANK_STYLES = {
  0: 'from-yellow-400 to-amber-500 shadow-[0_4px_16px_rgba(245,158,11,0.4)]',
  1: 'from-gray-300 to-gray-400 shadow-[0_4px_16px_rgba(156,163,175,0.3)]',
  2: 'from-amber-600 to-amber-700 shadow-[0_4px_16px_rgba(180,83,9,0.3)]',
};

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${d}.${m}.${y}`;
}

export default function DayRanking({ players, getScoresForDate, onDeleteScore, getWordOfDay }) {
  const [date, setDate] = useState(todayString);

  const dayScores = useMemo(() => {
    const raw = getScoresForDate(date);
    return raw.map((s) => ({
      ...s,
      playerName: players.find((p) => p.id === s.playerId)?.name || 'Unbekannt',
    }));
  }, [date, getScoresForDate, players]);

  return (
    <div className="space-y-4 tab-content">
      {/* Date picker */}
      <GlassCard className="!p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Calendar size={20} className="text-amber-500" />
          <label htmlFor="wordle-day-date" className="text-dynamic-form text-sm font-medium">Datum:</label>
          <input
            id="wordle-day-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="glass-input !py-1.5"
          />
          <span className="text-dynamic-muted text-sm ml-auto">{formatDate(date)}</span>
        </div>
      </GlassCard>

      {/* Word of the day */}
      {(() => {
        const wordOfDay = getWordOfDay(date);
        return wordOfDay ? (
          <GlassCard className="!p-3 flex items-center justify-center gap-2">
            <span className="text-dynamic-muted text-sm font-medium">Wort des Tages:</span>
            <span className="font-bold text-dynamic-bold tracking-[0.25em] text-lg uppercase">{wordOfDay}</span>
          </GlassCard>
        ) : null;
      })()}

      {/* Rankings */}
      {dayScores.length === 0 ? (
        <GlassCard className="text-center">
          <Minus size={32} className="text-dynamic-muted mx-auto mb-2 opacity-40" />
          <p className="text-dynamic-muted text-sm">Keine Ergebnisse für diesen Tag.</p>
        </GlassCard>
      ) : (
        <div className="space-y-2">
          {dayScores.map((s, idx) => (
            <GlassCard key={s.id} className="!p-0 overflow-hidden group">
              <div className="flex items-center">
                {/* Rank badge */}
                <div className={`
                  w-14 h-full min-h-[60px] flex items-center justify-center flex-shrink-0
                  bg-gradient-to-br ${idx < 3 ? RANK_STYLES[idx] : 'from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600'}
                `}>
                  {idx === 0 ? (
                    <Trophy size={22} className="text-white" />
                  ) : (
                    <span className="text-white font-bold text-lg">{idx + 1}</span>
                  )}
                </div>

                {/* Player info */}
                <div className="flex-1 px-4 py-3 flex items-center justify-between">
                  <div>
                    <span className="text-dynamic-bold font-semibold text-base">{s.playerName}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Attempt badge */}
                    <div className={`
                      px-3 py-1 rounded-lg font-bold text-white text-sm
                      bg-gradient-to-r ${ATTEMPT_COLORS[s.attempts]}
                    `}>
                      {s.attempts <= 6 ? `${s.attempts}/6` : 'X'}
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => onDeleteScore(s.id)}
                      className="glass-button glass-button-danger !p-1.5 !rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      title="Ergebnis löschen"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
