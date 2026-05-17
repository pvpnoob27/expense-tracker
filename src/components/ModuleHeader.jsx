import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function ModuleHeader({ title, onBack }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <button
        onClick={onBack}
        className="glass-button !p-2.5 !rounded-full group"
        title="Zurück zum Hauptmenü"
      >
        <ArrowLeft 
          size={20} 
          className="text-dynamic-muted group-hover:text-dynamic-bold transition-colors duration-200" 
        />
      </button>
      <h2 className="text-2xl md:text-3xl font-bold text-dynamic-gradient tracking-tight">
        {title}
      </h2>
    </div>
  );
}
