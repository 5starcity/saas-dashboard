import styles from '../styles/ActivityFeed.module.css';

const activities = [
  { type: 'signup', user: 'Amara Okafor', time: '2 min ago', detail: 'Signed up for Pro Plan' },
  { type: 'payment', user: 'Kelechi Ibe', time: '11 min ago', detail: 'Payment of $299 received' },
  { type: 'alert', user: 'System', time: '34 min ago', detail: 'API response time spike detected' },
  { type: 'signup', user: 'Funmi Adeyemi', time: '1 hr ago', detail: 'New enterprise inquiry' },
  { type: 'payment', user: 'Obinna Chukwu', time: '2 hr ago', detail: 'Subscription renewed $49' },
  { type: 'alert', user: 'System', time: '3 hr ago', detail: 'Daily backup completed' },
];

const typeConfig: Record<string, { icon: string; color: string }> = {
  signup: { icon: '◎', color: 'var(--accent)' },
  payment: { icon: '◈', color: 'var(--green)' },
  alert: { icon: '◉', color: 'var(--yellow)' },
};

export default function ActivityFeed() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Activity</h3>
        <span className={styles.liveDot}>● Live</span>
      </div>

      <div className={styles.feed}>
        {activities.map((item, i) => {
          const config = typeConfig[item.type];
          return (
            <div key={i} className={styles.item}>
              <span className={styles.icon} style={{ color: config.color }}>{config.icon}</span>
              <div className={styles.content}>
                <p className={styles.user}>{item.user}</p>
                <p className={styles.detail}>{item.detail}</p>
              </div>
              <span className={styles.time}>{item.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
