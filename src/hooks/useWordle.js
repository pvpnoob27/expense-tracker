import { useState, useCallback, useMemo } from 'react';

const LS_PLAYERS = 'wordle_players';
const LS_SCORES = 'wordle_scores';
const LS_WORDS = 'wordle_words';

function loadJSON(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

export default function useWordle() {
  const [players, setPlayers] = useState(() => loadJSON(LS_PLAYERS));
  const [scores, setScores] = useState(() => loadJSON(LS_SCORES));
  const [words, setWords] = useState(() => loadJSON(LS_WORDS, {}));

  // ── Players ──────────────────────────────────────────────
  const addPlayer = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    const exists = loadJSON(LS_PLAYERS).some(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) return false;

    const player = { id: uid(), name: trimmed, createdAt: new Date().toISOString() };
    setPlayers((prev) => {
      const next = [...prev, player];
      saveJSON(LS_PLAYERS, next);
      return next;
    });
    return true;
  }, []);

  const deletePlayer = useCallback((playerId) => {
    setPlayers((prev) => {
      const next = prev.filter((p) => p.id !== playerId);
      saveJSON(LS_PLAYERS, next);
      return next;
    });
    // Also remove that player's scores
    setScores((prev) => {
      const next = prev.filter((s) => s.playerId !== playerId);
      saveJSON(LS_SCORES, next);
      return next;
    });
  }, []);

  // ── Words of the Day ─────────────────────────────────────
  const setWordOfDay = useCallback((date, word) => {
    const trimmed = word ? word.trim().toUpperCase() : '';
    setWords((prev) => {
      const next = { ...prev };
      if (trimmed) {
        next[date] = trimmed;
      } else {
        delete next[date];
      }
      saveJSON(LS_WORDS, next);
      return next;
    });
  }, []);

  const getWordOfDay = useCallback(
    (date) => words[date] || '',
    [words]
  );

  // ── Scores ───────────────────────────────────────────────
  const addScore = useCallback((playerId, date, attempts) => {
    // Prevent duplicate: one score per player per day
    const existing = loadJSON(LS_SCORES);
    const duplicate = existing.some(
      (s) => s.playerId === playerId && s.date === date
    );
    if (duplicate) return false;

    const score = {
      id: uid(),
      playerId,
      date,
      attempts: Number(attempts),
      createdAt: new Date().toISOString(),
    };
    setScores((prev) => {
      const next = [...prev, score];
      saveJSON(LS_SCORES, next);
      return next;
    });
    return true;
  }, []);

  const deleteScore = useCallback((scoreId) => {
    setScores((prev) => {
      const next = prev.filter((s) => s.id !== scoreId);
      saveJSON(LS_SCORES, next);
      return next;
    });
  }, []);

  // ── Queries ──────────────────────────────────────────────
  const getScoresForDate = useCallback(
    (date) => {
      return scores
        .filter((s) => s.date === date)
        .sort((a, b) => a.attempts - b.attempts);
    },
    [scores]
  );

  const getPlayerStats = useCallback(
    (playerId) => {
      const ps = scores.filter((s) => s.playerId === playerId);
      if (ps.length === 0)
        return { games: 0, avg: 0, best: '-', worst: '-', wins: 0, winRate: 0, distribution: {} };

      const attempts = ps.map((s) => s.attempts);
      const wins = attempts.filter((a) => a <= 6).length;
      const sum = attempts.reduce((acc, a) => acc + a, 0);

      // Distribution: how many times each attempt count
      const distribution = {};
      for (let i = 1; i <= 7; i++) distribution[i] = 0;
      attempts.forEach((a) => { distribution[a] = (distribution[a] || 0) + 1; });

      return {
        games: ps.length,
        avg: +(sum / ps.length).toFixed(2),
        best: Math.min(...attempts),
        worst: Math.max(...attempts),
        wins,
        winRate: +((wins / ps.length) * 100).toFixed(1),
        distribution,
      };
    },
    [scores]
  );

  const getAllTimeLeaderboard = useMemo(() => {
    return players
      .map((p) => {
        const ps = scores.filter((s) => s.playerId === p.id);
        if (ps.length === 0) return { ...p, avg: Infinity, games: 0 };
        const sum = ps.reduce((acc, s) => acc + s.attempts, 0);
        return { ...p, avg: +(sum / ps.length).toFixed(2), games: ps.length };
      })
      .filter((p) => p.games > 0)
      .sort((a, b) => a.avg - b.avg);
  }, [players, scores]);

  const getHeadToHead = useCallback(
    (p1Id, p2Id) => {
      // Find all dates where BOTH players have a score
      const p1Scores = scores.filter((s) => s.playerId === p1Id);
      const p2Scores = scores.filter((s) => s.playerId === p2Id);

      const p1Map = {};
      p1Scores.forEach((s) => { p1Map[s.date] = s.attempts; });
      const p2Map = {};
      p2Scores.forEach((s) => { p2Map[s.date] = s.attempts; });

      const sharedDates = Object.keys(p1Map).filter((d) => d in p2Map);
      let p1Wins = 0;
      let p2Wins = 0;
      let draws = 0;

      sharedDates.forEach((d) => {
        if (p1Map[d] < p2Map[d]) p1Wins++;
        else if (p2Map[d] < p1Map[d]) p2Wins++;
        else draws++;
      });

      return {
        sharedGames: sharedDates.length,
        p1Wins,
        p2Wins,
        draws,
        dates: sharedDates.sort().reverse().map((d) => ({
          date: d,
          p1: p1Map[d],
          p2: p2Map[d],
        })),
      };
    },
    [scores]
  );

  return {
    players,
    scores,
    words,
    addPlayer,
    deletePlayer,
    addScore,
    deleteScore,
    setWordOfDay,
    getWordOfDay,
    getScoresForDate,
    getPlayerStats,
    getAllTimeLeaderboard,
    getHeadToHead,
  };
}
