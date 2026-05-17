import React, { useState } from 'react';
import { UserPlus, Trash2, User } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function PlayerManager({ players, onAddPlayer, onDeletePlayer }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Bitte einen Namen eingeben.');
      return;
    }
    const ok = onAddPlayer(name);
    if (!ok) {
      setError('Spieler existiert bereits.');
      return;
    }
    setName('');
  };

  return (
    <div className="space-y-4 tab-content">
      {/* Add player form */}
      <GlassCard>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input
              id="wordle-player-name"
              type="text"
              placeholder="Spielername eingeben..."
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              className="glass-input w-full"
            />
          </div>
          <button type="submit" className="glass-button glass-button-primary flex items-center justify-center gap-2 whitespace-nowrap">
            <UserPlus size={18} />
            Hinzufügen
          </button>
        </form>
        {error && (
          <p className="text-red-500 dark:text-red-400 text-sm mt-2 animate-pulse">{error}</p>
        )}
      </GlassCard>

      {/* Player list */}
      {players.length === 0 ? (
        <GlassCard className="text-center">
          <p className="text-dynamic-muted text-sm">Noch keine Spieler hinzugefügt.</p>
        </GlassCard>
      ) : (
        <div className="space-y-2">
          {players.map((p) => (
            <GlassCard key={p.id} className="!p-4 flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-md">
                  <User size={18} className="text-white" />
                </div>
                <span className="text-dynamic-bold font-semibold">{p.name}</span>
              </div>
              <button
                onClick={() => onDeletePlayer(p.id)}
                className="glass-button glass-button-danger !p-2 !rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                title="Spieler löschen"
              >
                <Trash2 size={16} />
              </button>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
