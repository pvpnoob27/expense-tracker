import React from 'react';
import GlassCard from './GlassCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function ExpenseChart({ expenses }) {
  const dataMap = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key]
  }));

  // Premium Apple-like colors for categories
  const COLORS = ['#007AFF', '#5856D6', '#FF2D55', '#34C759', '#FF9500'];

  return (
    <GlassCard className="h-80 flex flex-col">
      <h2 className="text-xl font-semibold mb-2 text-dynamic-main">Kategorien</h2>
      {data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-dynamic-muted text-sm italic">Keine Daten für Diagramm.</p>
        </div>
      ) : (
        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                stroke="transparent"
                strokeWidth={2}
                animationDuration={1000}
                animationEasing="ease-out"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--tooltip-bg, rgba(255, 255, 255, 0.8))', 
                  backdropFilter: 'blur(12px)',
                  borderRadius: '16px',
                  border: '1px solid var(--tooltip-border, rgba(255,255,255,0.6))',
                  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)'
                }}
                itemStyle={{ color: 'var(--tooltip-color, #1d1d1f)', fontWeight: 600 }}
                formatter={(value) => `${value.toFixed(2)} €`}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '13px', paddingTop: '15px', fontWeight: 500 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
