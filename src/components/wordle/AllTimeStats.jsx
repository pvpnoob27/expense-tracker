import React from 'react';
import { Trophy, TrendingUp, Target, BarChart3 } from 'lucide-react';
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

const RANK_BG = {
  0: 'from-yellow-400 to-amber-500',
  1: 'from-gray-300 to-gray-400',
  2: 'from-amber-600 to-amber-700',
};

export default function AllTimeStats({ leaderboard, getPlayerStats }) {
  if (leaderboard.length === 0) {
    return (
      <GlassCard className="text-center tab-content">
        <BarChart3 size={32} className="text-dynamic-muted mx-auto mb-2 opacity-40" />
        <p className="text-dynamic-muted text-sm">Noch keine Spieldaten vorhanden.</p>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-6 tab-content">
      {/* Leaderboard */}
      <GlassCard>
        <h3 className="text-dynamic-bold font-bold text-lg mb-4 flex items-center gap-2">
          <Trophy size={20} className="text-amber-500" />
          All-Time Rangliste
        </h3>
        <div className="space-y-3">
          {leaderboard.map((player, idx) => {
            const stats = getPlayerStats(player.id);
            const maxDist = Math.max(...Object.values(stats.distribution || {}), 1);

            return (
              <div
                key={player.id}
                className={`
                  rounded-2xl overflow-hidden transition-all duration-300
                  ${idx === 0
                    ? 'ring-2 ring-amber-400/40 shadow-lg shadow-amber-500/10'
                    : 'ring-1 ring-white/20 dark:ring-white/5'
                  }
                `}
              >
                {/* Player header row */}
                <div className="flex items-center bg-white/30 dark:bg-white/5 px-4 py-3">
                  {/* Rank */}
                  <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mr-3
                    ${idx < 3
                      ? `bg-gradient-to-br ${RANK_BG[idx]} text-white font-bold text-sm shadow-md`
                      : 'bg-gray-200 dark:bg-gray-700 text-dynamic-muted font-semibold text-sm'
                    }
                  `}>
                    {idx + 1}
                  </div>

                  {/* Name */}
                  <span className="text-dynamic-bold font-semibold flex-1">{player.name}</span>

                  {/* Key stats */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-dynamic-form" title="Durchschnitt">
                      <TrendingUp size={14} className="text-blue-500" />
                      <span className="font-bold text-dynamic-bold">{stats.avg}</span>
                    </div>
                    <div className="flex items-center gap-1 text-dynamic-form" title="Spiele">
                      <Target size={14} className="text-emerald-500" />
                      <span>{stats.games}</span>
                    </div>
                    <div className="text-dynamic-form" title="Win-Rate">
                      <span className="font-medium">{stats.winRate}%</span>
                    </div>
                  </div>
                </div>

                {/* Distribution bars */}
                <div className="px-4 py-3 bg-white/10 dark:bg-white/[0.02]">
                  <div className="grid grid-cols-7 gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => {
                      const count = stats.distribution?.[n] || 0;
                      const pct = maxDist > 0 ? (count / maxDist) * 100 : 0;
                      return (
                        <div key={n} className="flex flex-col items-center gap-1">
                          <div className="w-full h-16 bg-white/20 dark:bg-white/5 rounded-lg relative overflow-hidden flex items-end">
                            <div
                              className={`w-full ${ATTEMPT_COLORS[n]} rounded-lg transition-all duration-500`}
                              style={{ height: `${Math.max(pct, count > 0 ? 8 : 0)}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-dynamic-muted">
                            {n <= 6 ? n : 'X'}
                          </span>
                          <span className="text-[10px] text-dynamic-muted">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
