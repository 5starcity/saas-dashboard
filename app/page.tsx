import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import OrdersTable from './components/OrdersTable';
import ActivityFeed from './components/ActivityFeed';
import styles from './styles/Dashboard.module.css';

export default function Dashboard() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <Topbar />
        <div className={styles.content}>
          <div className={styles.statsGrid}>
            <StatCard
              label="Total Revenue"
              value={421800}
              prefix="$"
              change={18.2}
              changeLabel="vs last month"
            />
            <StatCard
              label="Active Users"
              value={24130}
              change={12.5}
              changeLabel="vs last month"
            />
            <StatCard
              label="New Orders"
              value={3847}
              change={-4.1}
              changeLabel="vs last month"
            />
            <StatCard
              label="Churn Rate"
              value={2.4}
              suffix="%"
              change={-0.8}
              changeLabel="vs last month"
            />
          </div>

          <RevenueChart />

          <div className={styles.bottomGrid}>
            <OrdersTable />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </div>
  );
}
