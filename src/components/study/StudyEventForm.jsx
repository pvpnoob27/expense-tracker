import React, { useState } from 'react';
import { Plus, X, GraduationCap } from 'lucide-react';
import GlassCard from '../GlassCard';
import FileUploadZone from './FileUploadZone';

export const SUBJECTS = [
  { id: 'mathe', label: 'Mathematik', color: 'bg-blue-500' },
  { id: 'deutsch', label: 'Deutsch', color: 'bg-red-500' },
  { id: 'englisch', label: 'Englisch', color: 'bg-amber-500' },
  { id: 'physik', label: 'Physik', color: 'bg-cyan-500' },
  { id: 'chemie', label: 'Chemie', color: 'bg-emerald-500' },
  { id: 'bio', label: 'Biologie', color: 'bg-green-500' },
  { id: 'info', label: 'Informatik', color: 'bg-violet-500' },
  { id: 'geschichte', label: 'Geschichte', color: 'bg-orange-500' },
  { id: 'sonstiges', label: 'Sonstiges', color: 'bg-gray-500' },
];

const PRIORITIES = [
  { id: 'low', label: 'Niedrig', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30' },
  { id: 'medium', label: 'Mittel', color: 'text-amber-500 bg-amber-500/10 border-amber-500/30' },
  { id: 'high', label: 'Hoch', color: 'text-red-500 bg-red-500/10 border-red-500/30' },
];

function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function StudyEventForm({ onAddEvent }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('mathe');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [topics, setTopics] = useState(['']);
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState([]);

  const addTopic = () => setTopics([...topics, '']);
  
  const removeTopic = (index) => {
    if (topics.length <= 1) return;
    setTopics(topics.filter((_, i) => i !== index));
  };

  const updateTopic = (index, value) => {
    const updated = [...topics];
    updated[index] = value;
    setTopics(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    const validTopics = topics.filter(t => t.trim());
    if (validTopics.length === 0) {
      alert('Bitte mindestens ein Lernthema angeben.');
      return;
    }

    const today = localDateStr(new Date());
    if (date <= today) {
      alert('Das Prüfungsdatum muss in der Zukunft liegen.');
      return;
    }

    const event = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: title.trim(),
      subject,
      date,
      priority,
      topics: validTopics,
      notes: notes.trim(),
      files,
      createdAt: new Date().toISOString(),
    };

    onAddEvent(event);

    // Reset
    setTitle('');
    setDate('');
    setPriority('medium');
    setTopics(['']);
    setNotes('');
    setFiles([]);
  };

  return (
    <GlassCard>
      <h3 className="text-lg font-bold text-dynamic-bold mb-5 flex items-center gap-2">
        <GraduationCap size={20} className="text-violet-500" />
        Neues Ereignis erstellen
      </h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1.5">Titel / Prüfung</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="z.B. Mathe-Klausur Kapitel 5-8"
            className="glass-input w-full"
            required
          />
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-2">Fach</label>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSubject(s.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border
                  ${subject === s.id 
                    ? 'bg-white/80 dark:bg-white/10 border-white/80 dark:border-white/20 shadow-sm text-dynamic-bold scale-105' 
                    : 'bg-white/30 dark:bg-black/20 border-white/40 dark:border-white/5 text-dynamic-muted hover:bg-white/50 dark:hover:bg-white/5'
                  }
                `}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date & Priority */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-dynamic-form mb-1.5">Prüfungsdatum</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={localDateStr(new Date())}
              className="glass-input w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dynamic-form mb-2">Priorität</label>
            <div className="flex gap-2">
              {PRIORITIES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border
                    ${priority === p.id 
                      ? `${p.color} border scale-105` 
                      : 'bg-white/30 dark:bg-black/20 border-white/40 dark:border-white/5 text-dynamic-muted hover:bg-white/50 dark:hover:bg-white/5'
                    }
                  `}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Topics */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-2">Lernthemen</label>
          <div className="space-y-2">
            {topics.map((topic, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-xs text-dynamic-muted font-mono w-5 text-right flex-shrink-0">{i + 1}.</span>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => updateTopic(i, e.target.value)}
                  placeholder={`Thema ${i + 1}`}
                  className="glass-input flex-1"
                />
                {topics.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTopic(i)}
                    className="flex-shrink-0 p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-all duration-200"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addTopic}
            className="mt-2 flex items-center gap-1.5 text-sm text-violet-500 hover:text-violet-400 font-medium transition-colors duration-200"
          >
            <Plus size={14} />
            Thema hinzufügen
          </button>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-1.5">Notizen (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Zusätzliche Infos, Seiten, Hinweise..."
            rows={3}
            className="glass-input w-full resize-none"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-dynamic-form mb-2">Dateien (optional)</label>
          <FileUploadZone files={files} onFilesChange={setFiles} />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="glass-button glass-button-primary w-full !bg-violet-500/80 !border-violet-400/50 !shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:!shadow-[0_6px_20px_rgba(139,92,246,0.23)] hover:!bg-violet-500/90 py-2.5 text-sm"
        >
          <span className="flex items-center justify-center gap-2">
            <GraduationCap size={16} />
            Ereignis erstellen & Lernplan generieren
          </span>
        </button>
      </form>
    </GlassCard>
  );
}
