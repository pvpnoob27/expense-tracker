import React, { useState } from 'react';
import { Users, PlusCircle, CalendarDays, Calendar, Trophy, Swords } from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';
import PlayerManager from '../components/wordle/PlayerManager';
import ScoreForm from '../components/wordle/ScoreForm';
import DayRanking from '../components/wordle/DayRanking';
import AllTimeStats from '../components/wordle/AllTimeStats';
import HeadToHead from '../components/wordle/HeadToHead';
import CalendarView from '../components/wordle/CalendarView';
import useWordle from '../hooks/useWordle';

const TABS = [
  { id: 'players', label: 'Spieler', icon: Users },
  { id: 'score', label: 'Eintragen', icon: PlusCircle },
  { id: 'day', label: 'Tages-Ranking', icon: CalendarDays },
  { id: 'calendar', label: 'Kalender', icon: Calendar },
  { id: 'alltime', label: 'All-Time', icon: Trophy },
  { id: 'h2h', label: 'Head-to-Head', icon: Swords },
];

export default function WordleTracker({ onBack }) {
  const [activeTab, setActiveTab] = useState('players');
  const {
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
  } = useWordle();

  const renderTab = () => {
    switch (activeTab) {
      case 'players':
        return (
          <PlayerManager
            players={players}
            onAddPlayer={addPlayer}
            onDeletePlayer={deletePlayer}
          />
        );
      case 'score':
        return (
          <ScoreForm
            players={players}
            onAddScore={addScore}
            getWordOfDay={getWordOfDay}
            onSetWordOfDay={setWordOfDay}
          />
        );
      case 'day':
        return (
          <DayRanking
            players={players}
            getScoresForDate={getScoresForDate}
            onDeleteScore={deleteScore}
            getWordOfDay={getWordOfDay}
          />
        );
      case 'calendar':
        return (
          <CalendarView
            players={players}
            scores={scores}
            words={words}
          />
        );
      case 'alltime':
        return (
          <AllTimeStats
            leaderboard={getAllTimeLeaderboard}
            getPlayerStats={getPlayerStats}
          />
        );
      case 'h2h':
        return (
          <HeadToHead
            players={players}
            getPlayerStats={getPlayerStats}
            getHeadToHead={getHeadToHead}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col flex-1 module-enter max-w-4xl mx-auto w-full">
      <ModuleHeader title="Wordle Tracker" onBack={onBack} />

      <main className="flex-1 w-full pb-10">
        <div className="mb-4">
          <p className="text-dynamic-muted text-sm md:text-base">
            Tracke Wordle-Ergebnisse, vergleiche Spieler und finde heraus, wer der Beste ist.
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-1.5 mb-6 overflow-x-auto pb-1 -mx-1 px-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap
                  transition-all duration-300
                  ${isActive
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-white shadow-lg shadow-amber-500/25'
                    : 'glass-button !shadow-none hover:!shadow-sm'
                  }
                `}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {renderTab()}
      </main>
    </div>
  );
}
