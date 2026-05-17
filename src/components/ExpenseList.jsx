import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { Pencil, Trash2, Check, X, Repeat } from 'lucide-react';

export default function ExpenseList({ expenses, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const startEdit = (expense) => {
    setEditingId(expense.id);
    setEditForm({ ...expense });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const saveEdit = () => {
    onEdit(editForm);
    setEditingId(null);
    setEditForm(null);
  };

  return (
    <GlassCard>
      <h2 className="text-xl font-semibold mb-5 text-dynamic-main">Verlauf</h2>
      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        {expenses.length === 0 ? (
          <p className="text-dynamic-muted text-sm italic text-center py-8">Noch keine Ausgaben erfasst.</p>
        ) : (
          expenses.map(expense => (
            <div key={expense.id} className="glass-panel !p-4 !rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center group hover:bg-white/60 dark:hover:bg-white/5 transition-colors shadow-sm">
              
              {editingId === expense.id ? (
                <div className="flex-1 w-full space-y-3 sm:space-y-0 sm:flex sm:space-x-3 items-center">
                  <input type="text" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} className="glass-input !py-1.5 w-full sm:w-1/3 text-sm" />
                  <input type="number" step="0.01" value={editForm.amount} onChange={e => setEditForm({...editForm, amount: parseFloat(e.target.value)})} className="glass-input !py-1.5 w-full sm:w-1/4 text-sm" />
                  <select value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value})} className="glass-input !py-1.5 w-full sm:w-1/4 text-sm" style={{ backgroundColor: 'transparent' }}>
                    <option value="Lebensmittel">Lebensmittel</option>
                    <option value="Miete">Miete</option>
                    <option value="Mobilität">Mobilität</option>
                    <option value="Unterhaltung">Unterhaltung</option>
                    <option value="Abonnements">Abonnements</option>
                    <option value="Sonstiges">Sonstiges</option>
                  </select>
                  <div className="flex space-x-2 justify-end w-full sm:w-auto pt-2 sm:pt-0">
                    <button onClick={saveEdit} className="p-1.5 bg-white/50 dark:bg-black/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors shadow-sm"><Check size={18} /></button>
                    <button onClick={cancelEdit} className="p-1.5 bg-white/50 dark:bg-black/30 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shadow-sm"><X size={18} /></button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1 w-full">
                    <p className="font-medium text-dynamic-main text-base">{expense.title}</p>
                    <div className="flex space-x-2 text-xs text-dynamic-muted mt-1.5 items-center">
                      <span className="bg-blue-500/10 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-200/50 dark:border-blue-500/30">{expense.category}</span>
                      <span>{new Date(expense.date).toLocaleDateString('de-DE')}</span>
                      {expense.isRecurring && (
                        <span className="flex items-center text-blue-500 font-medium" title="Monatliches Abo">
                          <Repeat size={12} className="mr-1" /> Abo
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 mt-3 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="font-semibold text-dynamic-bold text-lg">
                      {expense.amount.toFixed(2)} €
                    </span>
                    <div className="flex space-x-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(expense)} className="p-2 bg-white/40 dark:bg-black/30 text-dynamic-muted hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/80 dark:hover:bg-blue-900/30 rounded-xl transition-all shadow-sm" title="Bearbeiten"><Pencil size={16} /></button>
                      <button onClick={() => onDelete(expense.id)} className="p-2 bg-white/40 dark:bg-black/30 text-dynamic-muted hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/80 dark:hover:bg-red-900/30 rounded-xl transition-all shadow-sm" title="Löschen"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </GlassCard>
  );
}
