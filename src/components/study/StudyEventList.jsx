import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, Download, FileText, Image, File as FileIcon } from 'lucide-react';
import GlassCard from '../GlassCard';
import { SUBJECTS } from './StudyEventForm';

const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

const PRIORITY_COLORS = {
  high: 'text-red-500 bg-red-500/10',
  medium: 'text-amber-500 bg-amber-500/10',
  low: 'text-emerald-500 bg-emerald-500/10',
};

function formatSize(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function getFileIcon(type) {
  if (type && type.startsWith('image/')) return Image;
  if (type && type.includes('pdf')) return FileText;
  return FileIcon;
}

export default function StudyEventList({ events, sessions, onDeleteEvent }) {
  const [expandedId, setExpandedId] = useState(null);

  if (events.length === 0) {
    return (
      <GlassCard>
        <h3 className="text-lg font-bold text-dynamic-bold mb-4">Alle Ereignisse</h3>
        <p className="text-dynamic-muted text-sm text-center py-8">Keine Ereignisse vorhanden.</p>
      </GlassCard>
    );
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDownload = (file) => {
    const a = document.createElement('a');
    a.href = file.data;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-4 tab-content">
      <h3 className="text-lg font-bold text-dynamic-bold px-1">Alle Ereignisse ({events.length})</h3>
      
      {events.sort((a, b) => a.date.localeCompare(b.date)).map(event => {
        const subj = SUBJECT_MAP[event.subject] || SUBJECT_MAP['sonstiges'];
        const isExpanded = expandedId === event.id;
        const eventSessions = sessions.filter(s => s.eventId === event.id);
        const completed = eventSessions.filter(s => s.completed).length;
        const percent = eventSessions.length > 0 ? Math.round((completed / eventSessions.length) * 100) : 0;
        const isPast = event.date < new Date().toISOString().split('T')[0];

        return (
          <GlassCard key={event.id} className="!p-0 overflow-hidden transition-all duration-300">
            {/* Header / Summary */}
            <div 
              onClick={() => toggleExpand(event.id)}
              className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer hover:bg-white/20 dark:hover:bg-white/5 transition-colors ${isPast ? 'opacity-70' : ''}`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${subj.color} text-white font-bold text-lg`}>
                  {subj.label.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-dynamic-bold text-base truncate pr-2 flex items-center gap-2">
                    {event.title}
                    {isPast && <span className="text-[10px] bg-gray-500/20 text-gray-500 px-2 py-0.5 rounded-full font-medium">Vergangen</span>}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/50 dark:bg-black/20 ${subj.color.replace('bg-', 'text-')}`}>
                      {subj.label}
                    </span>
                    <span className="text-dynamic-muted text-[10px]">•</span>
                    <span className="text-[12px] text-dynamic-muted font-medium">
                      {new Date(event.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                    </span>
                    <span className="text-dynamic-muted text-[10px]">•</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${PRIORITY_COLORS[event.priority]}`}>
                      {event.priority}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pl-12 sm:pl-0">
                <div className="hidden sm:block w-32">
                  <div className="flex justify-between text-[11px] font-medium mb-1">
                    <span className="text-dynamic-muted">Fortschritt</span>
                    <span className="text-violet-500">{percent}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 rounded-full" style={{ width: `${percent}%` }} />
                  </div>
                </div>
                <div className="p-1.5 rounded-lg text-dynamic-muted">
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>
            </div>

            {/* Expanded Details */}
            {isExpanded && (
              <div className="p-5 pt-0 border-t border-white/20 dark:border-white/5 bg-white/10 dark:bg-black/10 animate-[slideUpFade_0.3s_ease]">
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Col: Topics & Notes */}
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-xs font-bold text-dynamic-muted uppercase tracking-wider mb-2">Lernthemen</h5>
                      <ul className="list-disc list-inside space-y-1">
                        {event.topics.map((t, i) => (
                          <li key={i} className="text-sm text-dynamic-bold">{t}</li>
                        ))}
                      </ul>
                    </div>
                    
                    {event.notes && (
                      <div>
                        <h5 className="text-xs font-bold text-dynamic-muted uppercase tracking-wider mb-2">Notizen</h5>
                        <p className="text-sm text-dynamic-bold whitespace-pre-wrap bg-white/30 dark:bg-white/5 p-3 rounded-xl border border-white/40 dark:border-white/10">
                          {event.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Col: Files & Actions */}
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-xs font-bold text-dynamic-muted uppercase tracking-wider mb-2">Angehängte Dateien ({event.files?.length || 0})</h5>
                      {!event.files || event.files.length === 0 ? (
                        <p className="text-sm text-dynamic-muted italic">Keine Dateien angehängt.</p>
                      ) : (
                        <div className="space-y-2">
                          {event.files.map(file => {
                            const Icon = getFileIcon(file.type);
                            return (
                              <div key={file.id} className="flex items-center justify-between p-2.5 rounded-xl bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/10 group">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                                    <Icon size={14} className="text-violet-500" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-xs font-medium text-dynamic-bold truncate max-w-[120px] sm:max-w-[200px]">{file.name}</p>
                                    <p className="text-[10px] text-dynamic-muted">{formatSize(file.size)}</p>
                                  </div>
                                </div>
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleDownload(file); }}
                                  className="p-1.5 rounded-md hover:bg-violet-500/10 text-violet-500 transition-colors"
                                  title="Herunterladen"
                                >
                                  <Download size={14} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/20 dark:border-white/10 flex justify-end">
                      <button
                        onClick={(e) => { e.stopPropagation(); onDeleteEvent(event.id); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 size={16} />
                        Ereignis löschen
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </GlassCard>
        );
      })}
    </div>
  );
}
