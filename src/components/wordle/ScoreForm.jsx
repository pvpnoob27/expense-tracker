import React, { useState, useMemo } from 'react';
import { PlusCircle, Type, Check } from 'lucide-react';
import GlassCard from '../GlassCard';

const ATTEMPT_OPTIONS = [
  { value: 1, label: '1', color: 'bg-emerald-500' },
  { value: 2, label: '2', color: 'bg-emerald-400' },
  { value: 3, label: '3', color: 'bg-yellow-400' },
  { value: 4, label: '4', color: 'bg-yellow-500' },
  { value: 5, label: '5', color: 'bg-orange-400' },
  { value: 6, label: '6', color: 'bg-orange-500' },
  { value: 7, label: 'X', color: 'bg-red-500' },
];

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function ScoreForm({ players, onAddScore, getWordOfDay, onSetWordOfDay }) {
  // ── Word of the Day (independent) ─────────────────────────
  const [wordDate, setWordDate] = useState(todayString);
  const [wordInput, setWordInput] = useState('');
  const [wordSaved, setWordSaved] = useState(false);

  const existingWord = useMemo(() => getWordOfDay(wordDate), [wordDate, getWordOfDay]);

  const handleSaveWord = (e) => {
    e.preventDefault();
    if (!wordInput.trim() && !existingWord) return;
    onSetWordOfDay(wordDate, wordInput);
    setWordSaved(true);
    if (!wordInput.trim()) setWordInput('');
    setTimeout(() => setWordSaved(false), 2000);
  };

  // ── Score entry ───────────────────────────────────────────
  const [playerId, setPlayerId] = useState('');
  const [date, setDate] = useState(todayString);
  const [attempts, setAttempts] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!playerId) { setError('Bitte einen Spieler auswählen.'); return; }
    if (attempts === null) { setError('Bitte die Anzahl der Versuche wählen.'); return; }
    if (!date) { setError('Bitte ein Datum wählen.'); return; }

    const ok = onAddScore(playerId, date, attempts);
    if (!ok) {
      setError('Für diesen Spieler gibt es bereits einen Eintrag an diesem Tag.');
      return;
    }

    const playerName = players.find((p) => p.id === playerId)?.name || '';
    setSuccess(`${playerName}: ${attempts <= 6 ? attempts : 'X'} Versuche am ${date} gespeichert!`);
    setAttempts(null);
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="space-y-4 tab-content">
      {/* ── Word of the Day ──────────────────────────── */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-3">
          <Type size={18} className="text-amber-500" />
          <h3 className="text-dynamic-bold font-bold text-base">Wort des Tages</h3>
        </div>
        <form onSubmit={handleSaveWord} className="flex flex-col sm:flex-row items-end gap-3">
          <div>
            <label htmlFor="wordle-word-date" className="text-dynamic-form text-sm font-medium mb-1 block">Datum</label>
            <input
              id="wordle-word-date"
              type="date"
              value={wordDate}
              onChange={(e) => { setWordDate(e.target.value); setWordSaved(false); }}
              className="glass-input w-full"
            />
          </div>
          <div className="flex-1 min-w-0">
            <label htmlFor="wordle-word-input" className="text-dynamic-form text-sm font-medium mb-1 block">
              Wort
              {existingWord && (
                <span className="text-amber-500 dark:text-amber-400 ml-2 font-normal">
                  Aktuell: <span className="font-bold tracking-widest">{existingWord}</span>
                </span>
              )}
            </label>
            <input
              id="wordle-word-input"
              type="text"
              placeholder={existingWord || 'z.B. CRANE'}
              value={wordInput}
              onChange={(e) => { setWordInput(e.target.value); setWordSaved(false); }}
              maxLength={10}
              className="glass-input w-full uppercase tracking-widest font-bold"
            />
          </div>
          <button
            type="submit"
            className={`glass-button flex items-center gap-2 whitespace-nowrap transition-all duration-300 ${
              wordSaved
                ? '!bg-emerald-500/20 !border-emerald-400/50 !text-emerald-600 dark:!text-emerald-400'
                : 'glass-button-primary'
            }`}
          >
            {wordSaved ? <Check size={18} /> : <Type size={18} />}
            {wordSaved ? 'Gespeichert' : 'Speichern'}
          </button>
        </form>
        <p className="text-dynamic-muted text-xs mt-2">
          Das Wort wird unabhängig von Spielern für den jeweiligen Tag gespeichert.
        </p>
      </GlassCard>

      {/* ── Score Entry ──────────────────────────────── */}
      <GlassCard>
        <h3 className="text-dynamic-bold font-bold text-lg mb-4">Ergebnis eintragen</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Player + Date row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="wordle-score-player" className="text-dynamic-form text-sm font-medium mb-1 block">Spieler</label>
              <select
                id="wordle-score-player"
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                className="glass-input w-full"
              >
                <option value="">Spieler wählen...</option>
                {players.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="wordle-score-date" className="text-dynamic-form text-sm font-medium mb-1 block">Datum</label>
              <input
                id="wordle-score-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="glass-input w-full"
              />
            </div>
          </div>

          {/* Attempts selector – Wordle-style tiles */}
          <div>
            <label className="text-dynamic-form text-sm font-medium mb-2 block">Versuche</label>
            <div className="flex gap-2 flex-wrap">
              {ATTEMPT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAttempts(opt.value)}
                  className={`
                    w-12 h-12 rounded-xl font-bold text-lg transition-all duration-200
                    flex items-center justify-center border-2
                    ${attempts === opt.value
                      ? `${opt.color} text-white border-transparent shadow-lg scale-110`
                      : 'bg-white/30 dark:bg-white/5 border-white/30 dark:border-white/10 text-dynamic-muted hover:scale-105'
                    }
                  `}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button type="submit" className="glass-button glass-button-primary flex items-center gap-2">
              <PlusCircle size={18} />
              Eintragen
            </button>
          </div>

          {error && <p className="text-red-500 dark:text-red-400 text-sm animate-pulse">{error}</p>}
          {success && <p className="text-emerald-500 dark:text-emerald-400 text-sm font-medium">{success}</p>}
        </form>
      </GlassCard>
    </div>
  );
}
