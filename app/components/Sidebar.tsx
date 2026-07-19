'use client';
import { useState } from 'react';
import styles from '../styles/Sidebar.module.css';

const navItems = [
  { icon: '▣', label: 'Overview', active: true },
  { icon: '◈', label: 'Analytics', active: false },
  { icon: '◎', label: 'Revenue', active: false },
  { icon: '⬡', label: 'Customers', active: false },
  { icon: '◫', label: 'Products', active: false },
  { icon: '◷', label: 'Reports', active: false },
];

const bottomItems = [
  { icon: '◌', label: 'Settings' },
  { icon: '◉', label: 'Help' },
];

export default function Sidebar() {
  const [active, setActive] = useState('Overview');

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoMark}>N</span>
        <span className={styles.logoText}>NovaDash</span>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navLabel}>Main</p>
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`${styles.navItem} ${active === item.label ? styles.navItemActive : ''}`}
            onClick={() => setActive(item.label)}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span>{item.label}</span>
            {active === item.label && <span className={styles.navDot} />}
          </button>
        ))}
      </nav>

      <div className={styles.navBottom}>
        <p className={styles.navLabel}>System</p>
        {bottomItems.map((item) => (
          <button key={item.label} className={styles.navItem}>
            <span className={styles.navIcon}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className={styles.userCard}>
        <div className={styles.avatar}>J</div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>Jima</p>
          <p className={styles.userRole}>Admin</p>
        </div>
        <span className={styles.userStatus} />
      </div>
    </aside>
  );
}
