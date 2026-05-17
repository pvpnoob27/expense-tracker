import React, { useState, useMemo } from 'react';
import { Swords, TrendingUp, Target, Award, Minus } from 'lucide-react';
import GlassCard from '../GlassCard';

const ATTEMPT_COLORS = {
  1: 'bg-emerald-500',
  2: 'bg-emerald-400',
  3: 'bg-yellow-400',
  4: 'bg-yellow-500',
  5: 'bg-orange-400',
  6: 'bg-orange-500',
  7: 'bg-red-500',
};

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${d}.${m}.${y}`;
}

export default function HeadToHead({ players, getPlayerStats, getHeadToHead }) {
  const [p1Id, setP1Id] = useState('');
  const [p2Id, setP2Id] = useState('');

  const canCompare = p1Id && p2Id && p1Id !== p2Id;

  const comparison = useMemo(() => {
    if (!canCompare) return null;
    const h2h = getHeadToHead(p1Id, p2Id);
    const s1 = getPlayerStats(p1Id);
    const s2 = getPlayerStats(p2Id);
    const p1 = players.find((p) => p.id === p1Id);
    const p2 = players.find((p) => p.id === p2Id);
    return { h2h, s1, s2, p1, p2 };
  }, [p1Id, p2Id, canCompare, getHeadToHead, getPlayerStats, players]);

  const StatBox = ({ label, v1, v2, lowerIsBetter = true, icon: Icon }) => {
    const n1 = typeof v1 === 'number' ? v1 : parseFloat(v1) || 0;
    const n2 = typeof v2 === 'number' ? v2 : parseFloat(v2) || 0;
    const winner = lowerIsBetter
      ? (n1 < n2 ? 1 : n2 < n1 ? 2 : 0)
      : (n1 > n2 ? 1 : n2 > n1 ? 2 : 0);

    return (
      <div className="grid grid-cols-3 items-center gap-2 py-2.5">
        <div className={`text-right font-bold text-lg ${winner === 1 ? 'text-emerald-500' : 'text-dynamic-bold'}`}>
          {v1}
        </div>
        <div className="text-center flex flex-col items-center gap-0.5">
          {Icon && <Icon size={14} className="text-dynamic-muted" />}
          <span className="text-[11px] text-dynamic-muted font-medium uppercase tracking-wider">{label}</span>
        </div>
        <div className={`text-left font-bold text-lg ${winner === 2 ? 'text-emerald-500' : 'text-dynamic-bold'}`}>
          {v2}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 tab-content">
      {/* Player selection */}
      <GlassCard className="!p-4">
        <div className="flex items-center gap-2 mb-3">
          <Swords size={20} className="text-amber-500" />
          <h3 className="text-dynamic-bold font-bold">Head-to-Head</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="wordle-h2h-p1" className="text-dynamic-form text-sm font-medium mb-1 block">Spieler 1</label>
            <select
              id="wordle-h2h-p1"
              value={p1Id}
              onChange={(e) => setP1Id(e.target.value)}
              className="glass-input w-full"
            >
              <option value="">Wählen...</option>
              {players.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === p2Id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="wordle-h2h-p2" className="text-dynamic-form text-sm font-medium mb-1 block">Spieler 2</label>
            <select
              id="wordle-h2h-p2"
              value={p2Id}
              onChange={(e) => setP2Id(e.target.value)}
              className="glass-input w-full"
            >
              <option value="">Wählen...</option>
              {players.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === p1Id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Comparison results */}
      {!canCompare ? (
        <GlassCard className="text-center">
          <p className="text-dynamic-muted text-sm">Wähle zwei verschiedene Spieler zum Vergleichen.</p>
        </GlassCard>
      ) : comparison && (
        <>
          {/* Names header */}
          <GlassCard className="!p-0 overflow-hidden">
            <div className="grid grid-cols-3 items-center">
              <div className="bg-gradient-to-r from-blue-500/20 to-blue-500/5 dark:from-blue-500/10 dark:to-transparent p-4 text-center">
                <span className="text-dynamic-bold font-bold text-lg">{comparison.p1?.name}</span>
              </div>
              <div className="text-center">
                <span className="text-dynamic-muted font-bold text-sm">VS</span>
              </div>
              <div className="bg-gradient-to-l from-rose-500/20 to-rose-500/5 dark:from-rose-500/10 dark:to-transparent p-4 text-center">
                <span className="text-dynamic-bold font-bold text-lg">{comparison.p2?.name}</span>
              </div>
            </div>

            <div className="px-6 py-2 divide-y divide-white/10 dark:divide-white/5">
              <StatBox label="AVG" v1={comparison.s1.avg} v2={comparison.s2.avg} icon={TrendingUp} />
              <StatBox label="Best" v1={comparison.s1.best} v2={comparison.s2.best} icon={Award} />
              <StatBox label="Worst" v1={comparison.s1.worst === 7 ? 'X' : comparison.s1.worst} v2={comparison.s2.worst === 7 ? 'X' : comparison.s2.worst} icon={Target} />
              <StatBox label="Win%" v1={`${comparison.s1.winRate}%`} v2={`${comparison.s2.winRate}%`} lowerIsBetter={false} icon={Target} />
              <StatBox label="Spiele" v1={comparison.s1.games} v2={comparison.s2.games} lowerIsBetter={false} />
            </div>
          </GlassCard>

          {/* H2H Record */}
          <GlassCard>
            <h4 className="text-dynamic-bold font-bold text-sm mb-3 uppercase tracking-wider">Direktvergleich ({comparison.h2h.sharedGames} gemeinsame Tage)</h4>

            {comparison.h2h.sharedGames === 0 ? (
              <p className="text-dynamic-muted text-sm">Keine gemeinsamen Spieltage gefunden.</p>
            ) : (
              <>
                {/* Win bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm font-bold mb-1">
                    <span className="text-blue-500">{comparison.h2h.p1Wins} Siege</span>
                    {comparison.h2h.draws > 0 && <span className="text-dynamic-muted">{comparison.h2h.draws} Unentschieden</span>}
                    <span className="text-rose-500">{comparison.h2h.p2Wins} Siege</span>
                  </div>
                  <div className="h-3 rounded-full overflow-hidden flex bg-gray-200 dark:bg-gray-700">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-500"
                      style={{ width: `${(comparison.h2h.p1Wins / comparison.h2h.sharedGames) * 100}%` }}
                    />
                    <div
                      className="bg-gray-400 dark:bg-gray-500 transition-all duration-500"
                      style={{ width: `${(comparison.h2h.draws / comparison.h2h.sharedGames) * 100}%` }}
                    />
                    <div
                      className="bg-gradient-to-r from-rose-400 to-rose-500 transition-all duration-500"
                      style={{ width: `${(comparison.h2h.p2Wins / comparison.h2h.sharedGames) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Match history */}
                <div className="space-y-1.5 max-h-64 overflow-y-auto">
                  {comparison.h2h.dates.map((d) => {
                    const winner = d.p1 < d.p2 ? 1 : d.p2 < d.p1 ? 2 : 0;
                    return (
                      <div
                        key={d.date}
                        className="grid grid-cols-3 items-center text-sm py-1.5 px-2 rounded-lg bg-white/20 dark:bg-white/5"
                      >
                        <div className={`text-right font-bold ${winner === 1 ? 'text-emerald-500' : 'text-dynamic-bold'}`}>
                          <span className={`inline-block w-7 h-7 rounded-md text-white text-xs font-bold leading-7 text-center ${ATTEMPT_COLORS[d.p1]}`}>
                            {d.p1 <= 6 ? d.p1 : 'X'}
                          </span>
                        </div>
                        <div className="text-center text-dynamic-muted text-xs">{formatDate(d.date)}</div>
                        <div className={`text-left font-bold ${winner === 2 ? 'text-emerald-500' : 'text-dynamic-bold'}`}>
                          <span className={`inline-block w-7 h-7 rounded-md text-white text-xs font-bold leading-7 text-center ${ATTEMPT_COLORS[d.p2]}`}>
                            {d.p2 <= 6 ? d.p2 : 'X'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </GlassCard>
        </>
      )}
    </div>
  );
}
