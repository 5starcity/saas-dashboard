import styles from '../styles/Topbar.module.css';

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <h1 className={styles.pageTitle}>Overview</h1>
        <span className={styles.pageDate}>December 2024</span>
      </div>
      <div className={styles.right}>
        <div className={styles.search}>
          <span className={styles.searchIcon}>⌕</span>
          <input type="text" placeholder="Search..." className={styles.searchInput} />
        </div>
        <button className={styles.notifBtn}>
          <span>◎</span>
          <span className={styles.notifDot} />
        </button>
        <button className={styles.exportBtn}>Export ↓</button>
      </div>
    </header>
  );
}
