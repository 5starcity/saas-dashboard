import styles from '../styles/OrdersTable.module.css';

const orders = [
  { id: '#ORD-4821', customer: 'Adaeze Obi', product: 'Pro Plan', amount: 299, status: 'completed', date: 'Dec 18' },
  { id: '#ORD-4820', customer: 'Emeka Nwosu', product: 'Starter Plan', amount: 49, status: 'completed', date: 'Dec 18' },
  { id: '#ORD-4819', customer: 'Chisom Eze', product: 'Enterprise', amount: 999, status: 'pending', date: 'Dec 17' },
  { id: '#ORD-4818', customer: 'Tunde Afolabi', product: 'Pro Plan', amount: 299, status: 'completed', date: 'Dec 17' },
  { id: '#ORD-4817', customer: 'Ngozi Uche', product: 'Starter Plan', amount: 49, status: 'failed', date: 'Dec 16' },
  { id: '#ORD-4816', customer: 'Bello Rashid', product: 'Pro Plan', amount: 299, status: 'completed', date: 'Dec 16' },
];

const statusClass: Record<string, string> = {
  completed: 'statusCompleted',
  pending: 'statusPending',
  failed: 'statusFailed',
};

export default function OrdersTable() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Orders</h3>
        <button className={styles.viewAll}>View all →</button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className={styles.row}>
                <td className={styles.orderId}>{order.id}</td>
                <td>{order.customer}</td>
                <td className={styles.muted}>{order.product}</td>
                <td className={styles.amount}>${order.amount}</td>
                <td>
                  <span className={`${styles.status} ${styles[statusClass[order.status]]}`}>
                    {order.status}
                  </span>
                </td>
                <td className={styles.muted}>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
