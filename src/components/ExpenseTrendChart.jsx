import React, { useState, useMemo } from 'react';
import GlassCard from './GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ExpenseTrendChart({ expenses, incomes = [] }) {
  const [timeframe, setTimeframe] = useState('month'); // week, month, halfyear, year

  // Derive recurring totals from actual entries (deduplicated by title)
  const recurringExpenseTotal = useMemo(() => {
    const unique = new Map();
    expenses.filter(e => e.isRecurring).forEach(e => unique.set(e.title, e.amount));
    return [...unique.values()].reduce((sum, a) => sum + a, 0);
  }, [expenses]);

  const recurringIncomeTotal = useMemo(() => {
    const unique = new Map();
    incomes.filter(i => i.isRecurring).forEach(i => unique.set(i.title, i.amount));
    return [...unique.values()].reduce((sum, a) => sum + a, 0);
  }, [incomes]);

  // Helper: format a local date as YYYY-MM-DD without timezone shift
  const toLocalDateStr = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  // Helper: format a local date as YYYY-MM
  const toLocalMonthStr = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  };

  const data = useMemo(() => {
    const now = new Date();
    now.setHours(23, 59, 59, 999);
    
    let result = [];
    
    if (timeframe === 'week') {
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = toLocalDateStr(d);
        const sumExp = expenses.filter(e => e.date === dateStr).reduce((acc, curr) => acc + curr.amount, 0);
        const sumInc = incomes.filter(inc => inc.date === dateStr).reduce((acc, curr) => acc + curr.amount, 0);
        result.push({ name: d.toLocaleDateString('de-DE', { weekday: 'short' }), expenses: sumExp, incomes: sumInc, fullDate: dateStr });
      }
    } else if (timeframe === 'month') {
      for (let i = 29; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = toLocalDateStr(d);
        const sumExp = expenses.filter(e => e.date === dateStr).reduce((acc, curr) => acc + curr.amount, 0);
        const sumInc = incomes.filter(inc => inc.date === dateStr).reduce((acc, curr) => acc + curr.amount, 0);
        result.push({ name: d.getDate().toString(), expenses: sumExp, incomes: sumInc, fullDate: dateStr });
      }
    } else if (timeframe === 'halfyear' || timeframe === 'year') {
      const monthsCount = timeframe === 'halfyear' ? 6 : 12;
      for (let i = monthsCount - 1; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthPrefix = toLocalMonthStr(d);

        // Sum only non-recurring entries for this month
        const nonRecurringExp = expenses
          .filter(e => e.date.startsWith(monthPrefix) && !e.isRecurring)
          .reduce((acc, curr) => acc + curr.amount, 0);
        const nonRecurringInc = incomes
          .filter(inc => inc.date.startsWith(monthPrefix) && !inc.isRecurring)
          .reduce((acc, curr) => acc + curr.amount, 0);

        // Add recurring totals to every month
        const sumExp = nonRecurringExp + recurringExpenseTotal;
        const sumInc = nonRecurringInc + recurringIncomeTotal;

        result.push({ name: d.toLocaleDateString('de-DE', { month: 'short' }), expenses: sumExp, incomes: sumInc, monthPrefix });
      }
    }
    
    return result;
  }, [expenses, incomes, timeframe, recurringExpenseTotal, recurringIncomeTotal]);

  return (
    <GlassCard className="h-80 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-dynamic-main">Verlauf</h2>
        <div className="flex bg-white/40 dark:bg-black/30 rounded-lg p-1 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-sm">
          {[
            { id: 'week', label: '7T' },
            { id: 'month', label: '30T' },
            { id: 'halfyear', label: '6M' },
            { id: 'year', label: '1J' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTimeframe(t.id)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all duration-300 ${timeframe === t.id ? 'bg-white/80 dark:bg-white/20 shadow-sm text-blue-600 dark:text-blue-400' : 'text-dynamic-muted hover:text-gray-800 dark:hover:text-gray-200 hover:bg-white/30 dark:hover:bg-white/10'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="colorIncomes" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22C55E" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#6B7280' }} 
              dy={10} 
              minTickGap={5}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#6B7280' }} 
              tickFormatter={(val) => val === 0 ? '' : `€${val}`} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--tooltip-bg, rgba(255, 255, 255, 0.8))', 
                backdropFilter: 'blur(12px)',
                borderRadius: '12px',
                border: '1px solid var(--tooltip-border, rgba(255,255,255,0.6))',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)'
              }}
              itemStyle={{ color: 'var(--tooltip-color, #1d1d1f)', fontWeight: 600 }}
              labelFormatter={(label, payload) => {
                if (payload && payload.length > 0 && payload[0].payload.fullDate) {
                  // Parse date parts directly to avoid timezone issues
                  const parts = payload[0].payload.fullDate.split('-');
                  return `${parseInt(parts[2])}.${parseInt(parts[1])}.${parts[0]}`;
                }
                if (payload && payload.length > 0 && payload[0].payload.monthPrefix) {
                  const parts = payload[0].payload.monthPrefix.split('-');
                  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, 15);
                  return d.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
                }
                return label;
              }}
            />
            <Area 
              type="monotone" 
              name="Einnahmen"
              dataKey="incomes" 
              stroke="#22C55E" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorIncomes)" 
              animationDuration={1500}
            />
            <Area 
              type="monotone" 
              name="Ausgaben"
              dataKey="expenses" 
              stroke="#EF4444" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorExpenses)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
