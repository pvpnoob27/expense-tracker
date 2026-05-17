import React, { useState, useEffect } from 'react';
import ModuleHeader from '../components/ModuleHeader';
import StudySidebar from '../components/study/StudySidebar';
import StudyDashboard from '../components/study/StudyDashboard';
import StudyEventForm from '../components/study/StudyEventForm';
import StudyPlanView from '../components/study/StudyPlanView';
import StudyEventList from '../components/study/StudyEventList';

function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function StudyTracker({ onBack, onImportToTodos }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('studyEvents');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('studyPlan');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('studyEvents', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('studyPlan', JSON.stringify(sessions));
  }, [sessions]);

  // The study plan generation algorithm
  const generateStudyPlan = (event) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(event.date + 'T00:00:00');
    
    // Calculate days from today up to the day before the exam
    const daysLeft = Math.max(1, Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24)));
    
    const newSessions = [];
    const topics = [...event.topics];
    
    // Priority weights: how many times should a topic be studied?
    const multipliers = { high: 3, medium: 2, low: 1 };
    const iterations = multipliers[event.priority] || 1;
    
    let studyQueue = [];
    for (let i = 0; i < iterations; i++) {
      studyQueue = [...studyQueue, ...topics];
    }
    
    // Ensure we have enough items for at least 1 session per day (excluding the review)
    while (studyQueue.length < daysLeft - 1) {
      studyQueue = [...studyQueue, ...topics];
    }

    // Add a final review session at the very end
    studyQueue.push('Zusammenfassung & Wiederholung');

    // Distribute N items evenly over D days
    const D = daysLeft;
    const N = studyQueue.length;
    let currentItem = 0;

    for (let i = 0; i < D; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i); // Start studying today/tomorrow
      const dateStr = localDateStr(d);

      // How many sessions should this specific day get?
      // Math.floor(N/D) + 1 for the remainder to spread them evenly
      const itemsForThisDay = Math.floor(N / D) + (i < (N % D) ? 1 : 0);

      for (let j = 0; j < itemsForThisDay; j++) {
        const topic = studyQueue[currentItem];
        const sessionTitle = `${event.subject.charAt(0).toUpperCase() + event.subject.slice(1)}: ${topic}`;
        
        const newSession = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          eventId: event.id,
          title: sessionTitle,
          date: dateStr,
          completed: false,
          topic: topic,
          exportedToTodo: true, // Automatically marked as exported
        };
        
        newSessions.push(newSession);
        
        // Auto-import each study session to the todo list
        onImportToTodos({
          title: sessionTitle,
          category: 'lernen',
          date: dateStr,
          priority: event.priority,
        });

        currentItem++;
      }
    }

    setSessions(prev => [...prev, ...newSessions].sort((a, b) => a.date.localeCompare(b.date)));
  };

  const handleAddEvent = (event) => {
    setEvents(prev => [...prev, event]);
    generateStudyPlan(event);
    
    // Auto-import the main event into the Todo list
    onImportToTodos({
      title: `Prüfung: ${event.title}`,
      category: 'lernen',
      date: event.date,
      priority: 'high', // Exams are always high priority in the todo list
    });

    setActiveTab('plan'); // Switch to plan view to see the generated plan
  };

  const handleDeleteEvent = (eventId) => {
    if (confirm('Bist du sicher? Alle Lernsessions und Dateien für dieses Ereignis werden ebenfalls gelöscht.')) {
      setEvents(prev => prev.filter(e => e.id !== eventId));
      setSessions(prev => prev.filter(s => s.eventId !== eventId));
    }
  };

  const handleToggleSession = (sessionId) => {
    setSessions(prev => prev.map(s => 
      s.id === sessionId ? { ...s, completed: !s.completed } : s
    ));
  };

  const handleExportToTodo = (session) => {
    const event = events.find(e => e.id === session.eventId);
    if (!event) return;

    onImportToTodos({
      title: session.title,
      category: 'lernen',
      date: session.date,
      priority: event.priority,
    });

    // Mark as exported
    setSessions(prev => prev.map(s => 
      s.id === session.id ? { ...s, exportedToTodo: true } : s
    ));
  };

  return (
    <div className="flex flex-col flex-1 module-enter">
      <ModuleHeader title="Lernplaner" onBack={onBack} />

      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 flex-1">
        {/* Sidebar */}
        <div className="md:w-64 flex-shrink-0">
          <StudySidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-full min-w-0">
          {activeTab === 'dashboard' && (
            <StudyDashboard 
              events={events} 
              sessions={sessions} 
              onToggleSession={handleToggleSession} 
            />
          )}

          {activeTab === 'add' && (
            <div className="tab-content">
              <StudyEventForm onAddEvent={handleAddEvent} />
            </div>
          )}

          {activeTab === 'plan' && (
            <StudyPlanView 
              sessions={sessions} 
              events={events}
              onToggleSession={handleToggleSession}
              onExportToTodo={handleExportToTodo}
            />
          )}

          {activeTab === 'all' && (
            <StudyEventList 
              events={events} 
              sessions={sessions}
              onDeleteEvent={handleDeleteEvent}
            />
          )}
        </main>
      </div>
    </div>
  );
}
