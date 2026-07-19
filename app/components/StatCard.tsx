'use client';
import { useEffect, useRef, useState } from 'react';
import styles from '../styles/StatCard.module.css';

interface StatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change: number;
  changeLabel: string;
  accent?: 'default' | 'green' | 'red' | 'yellow';
}

function useCounter(target: number, duration: number = 1400) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return count;
}

function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toLocaleString();
}

export default function StatCard({ label, value, prefix = '', suffix = '', change, changeLabel, accent = 'default' }: StatCardProps) {
  const count = useCounter(value);
  const isPositive = change >= 0;

  return (
    <div className={`${styles.card} ${styles[accent]}`}>
      <div className={styles.top}>
        <p className={styles.label}>{label}</p>
        <span className={`${styles.badge} ${isPositive ? styles.badgeGreen : styles.badgeRed}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(change)}%
        </span>
      </div>
      <p className={styles.value}>
        {prefix}<span className={styles.number}>{formatNumber(count)}</span>{suffix}
      </p>
      <p className={styles.subtext}>{changeLabel}</p>
    </div>
  );
}
