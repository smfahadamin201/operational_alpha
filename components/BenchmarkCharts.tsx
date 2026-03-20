'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const expensePctData = [
  { name: 'RETAXES', Client: 11.0, Q1: 8.3, Median: 10.8, Q4: 15.2 },
  { name: 'PROPINS', Client: 3.7, Q1: 3.9, Median: 3.9, Q4: 6.9 },
  { name: 'UTILITI', Client: 4.1, Q1: 4.5, Median: 5.8, Q4: 8.0 },
  { name: 'REPAIRS', Client: 3.2, Q1: 2.1, Median: 3.5, Q4: 6.3 },
  { name: 'MANAGEM', Client: 2.5, Q1: 3.0, Median: 3.0, Q4: 4.0 },
  { name: 'PAYROLL', Client: 7.0, Q1: 6.0, Median: 6.5, Q4: 10.6 },
  { name: 'MARKETI', Client: 1.5, Q1: 0.4, Median: 0.5, Q4: 1.6 },
  { name: 'GENERAL', Client: 1.8, Q1: 1.4, Median: 1.9, Q4: 4.1 },
];

const topLinePctData = [
  { name: 'EXP PCTREV', Client: 41, Q1: 34, Median: 42, Q4: 47 },
  { name: 'NOI PCTREV', Client: 59, Q1: 53, Median: 56, Q4: 66 },
];

const expensePerUnitData = [
  { name: 'RETAXES', Client: 213, Q1: 58, Median: 198, Q4: 224 },
  { name: 'PROPINS', Client: 72, Q1: 56, Median: 74, Q4: 90 },
  { name: 'UTILITI', Client: 79, Q1: 79, Median: 93, Q4: 101 },
  { name: 'REPAIRS', Client: 61, Q1: 24, Median: 36, Q4: 89 },
  { name: 'MANAGEM', Client: 49, Q1: 36, Median: 52, Q4: 69 },
  { name: 'PAYROLL', Client: 135, Q1: 93, Median: 112, Q4: 186 },
  { name: 'MARKETI', Client: 30, Q1: 4, Median: 12, Q4: 29 },
  { name: 'GENERAL', Client: 35, Q1: 26, Median: 26, Q4: 45 },
];

const topLinePerUnitData = [
  { name: 'REV PERUNIT', Client: 1938, Q1: 1164, Median: 1713, Q4: 1829 },
  { name: 'EXP PERUNIT', Client: 793, Q1: 427, Median: 585, Q4: 860 },
  { name: 'NOI PERUNIT', Client: 1145, Q1: 433, Median: 969, Q4: 1299 },
];

const Chart = ({ title, data, dataKeys, yAxisLabel }: { title: string, data: any[], dataKeys: { key: string, color: string }[], yAxisLabel: string }) => (
  <div className="h-80 w-full mb-8">
    <h3 className="text-lg font-bold mb-2 text-center">{title}</h3>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
        <Tooltip />
        <Legend />
        {dataKeys.map(dk => <Bar key={dk.key} dataKey={dk.key} fill={dk.color} />)}
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default function BenchmarkCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Chart 
        title="EXPENSE LINE-ITEMS (% OF REVENUE)" 
        data={expensePctData} 
        dataKeys={[{key: 'Client', color: '#3b82f6'}, {key: 'Q1', color: '#4b5563'}, {key: 'Median', color: '#f59e0b'}, {key: 'Q4', color: '#ef4444'}]}
        yAxisLabel="% OF REVENUE"
      />
      <Chart 
        title="TOP-LINE FINANCIALS (% OF REVENUE)" 
        data={topLinePctData} 
        dataKeys={[{key: 'Client', color: '#3b82f6'}, {key: 'Q1', color: '#4b5563'}, {key: 'Median', color: '#f59e0b'}, {key: 'Q4', color: '#ef4444'}]}
        yAxisLabel="% OF REVENUE"
      />
      <Chart 
        title="EXPENSE LINE-ITEMS ($ PER UNIT PER MONTH)" 
        data={expensePerUnitData} 
        dataKeys={[{key: 'Client', color: '#3b82f6'}, {key: 'Q1', color: '#4b5563'}, {key: 'Median', color: '#f59e0b'}, {key: 'Q4', color: '#ef4444'}]}
        yAxisLabel="$ PER UNIT PER MONTH"
      />
      <Chart 
        title="TOP-LINE FINANCIALS ($ PER UNIT PER MONTH)" 
        data={topLinePerUnitData} 
        dataKeys={[{key: 'Client', color: '#3b82f6'}, {key: 'Q1', color: '#4b5563'}, {key: 'Median', color: '#f59e0b'}, {key: 'Q4', color: '#ef4444'}]}
        yAxisLabel="$ PER UNIT PER MONTH"
      />
    </div>
  );
}
