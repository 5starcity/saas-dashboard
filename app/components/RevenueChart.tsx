'use client';
import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import styles from '../styles/RevenueChart.module.css';

const monthlyData = [
  { month: 'Jan', revenue: 18400, users: 1200 },
  { month: 'Feb', revenue: 22100, users: 1450 },
  { month: 'Mar', revenue: 19800, users: 1380 },
  { month: 'Apr', revenue: 27300, users: 1820 },
  { month: 'May', revenue: 31200, users: 2100 },
  { month: 'Jun', revenue: 28900, users: 1940 },
  { month: 'Jul', revenue: 35600, users: 2380 },
  { month: 'Aug', revenue: 41200, users: 2760 },
  { month: 'Sep', revenue: 38700, users: 2590 },
  { month: 'Oct', revenue: 44100, users: 2950 },
  { month: 'Nov', revenue: 52300, users: 3500 },
  { month: 'Dec', revenue: 61800, users: 4140 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltip}>
        <p className={styles.tooltipLabel}>{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className={styles.tooltipValue} style={{ color: entry.color }}>
            {entry.name === 'revenue' ? '$' : ''}{entry.value.toLocaleString()}
            {entry.name === 'users' ? ' users' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

type Metric = 'revenue' | 'users';

export default function RevenueChart() {
  const [metric, setMetric] = useState<Metric>('revenue');

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Performance Overview</h3>
          <p className={styles.subtitle}>Full year 2024 breakdown</p>
        </div>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${metric === 'revenue' ? styles.tabActive : ''}`}
            onClick={() => setMetric('revenue')}
          >Revenue</button>
          <button
            className={`${styles.tab} ${metric === 'users' ? styles.tabActive : ''}`}
            onClick={() => setMetric('users')}
          >Users</button>
        </div>
      </div>

      <div className={styles.chartWrap}>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c6af7" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#7c6af7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: '#6b6b80', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#6b6b80', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => metric === 'revenue' ? `$${(v/1000).toFixed(0)}k` : `${(v/1000).toFixed(1)}k`}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={metric}
              stroke="#7c6af7"
              strokeWidth={2}
              fill="url(#colorGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#7c6af7', stroke: '#0a0a0f', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
