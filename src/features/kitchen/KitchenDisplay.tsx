/* =====================================================
   KitchenDisplay — จอแสดงคิวครัว
   =====================================================
   แสดงออเดอร์แบ่ง 3 คอลัมน์: New → Cooking → Ready
   กดปุ่มเพื่อเลื่อนสถานะ
   ===================================================== */

import styles from './kitchen.module.css';
import { useOrderStore } from '../../store/useOrderStore';
import { OrderStatus } from '../../types';
import {
  Clock,
  CookingPot,
  CheckCircle,
  ArrowRight,
} from '@phosphor-icons/react';

const columns: {
  key: OrderStatus;
  label: string;
  color: string;
  icon: typeof Clock;
  nextStatus?: OrderStatus;
  nextLabel?: string;
}[] = [
  {
    key: 'pending',
    label: 'New Orders',
    color: '#f59e0b',
    icon: Clock,
    nextStatus: 'cooking',
    nextLabel: 'Start Cooking',
  },
  {
    key: 'cooking',
    label: 'Cooking',
    color: '#3b82f6',
    icon: CookingPot,
    nextStatus: 'ready',
    nextLabel: 'Mark Ready',
  },
  {
    key: 'ready',
    label: 'Ready to Serve',
    color: '#10b981',
    icon: CheckCircle,
    nextStatus: 'served',
    nextLabel: 'Serve Table',
  },
];

export const KitchenDisplay = () => {
  const orders = useOrderStore((s) => s.orders);
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);

  return (
    <div className={styles.container}>
      {/* ─── Header ─── */}
      <div className={styles.header}>
        <h1 className={styles.title}>🍳 Kitchen Display</h1>
        <div className={styles.clock}>
          {new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>

      {/* ─── Kanban Columns ─── */}
      <div className={styles.kanban}>
        {columns.map((col) => {
          const Icon = col.icon;
          const colOrders = orders.filter((o) => o.status === col.key);
          return (
            <div key={col.key} className={styles.column}>
              <div
                className={styles.colHeader}
                style={{ borderColor: col.color }}
              >
                <Icon size={22} color={col.color} weight="bold" />
                <span className={styles.colTitle}>{col.label}</span>
                <span
                  className={styles.colCount}
                  style={{ background: col.color + '25', color: col.color }}
                >
                  {colOrders.length}
                </span>
              </div>

              <div className={styles.colBody}>
                {colOrders.length === 0 ? (
                  <div className={styles.emptyCol}>No orders</div>
                ) : (
                  colOrders.map((order) => {
                    const minutesAgo = Math.floor(
                      (Date.now() - new Date(order.timestamp).getTime()) /
                        60000,
                    );
                    return (
                      <div key={order.id} className={styles.kitchenCard}>
                        <div className={styles.kcTop}>
                          <div className={styles.kcMeta}>
                            <span className={styles.kcOrder}>
                              #{order.orderNumber}
                            </span>
                            {order.tableId && (
                              <span className={styles.kcTable}>
                                Table {order.tableId.replace('t', '')}
                              </span>
                            )}
                          </div>
                          <span
                            className={styles.kcTime}
                            style={{
                              color: minutesAgo > 15 ? '#ef4444' : undefined,
                            }}
                          >
                            {minutesAgo}m ago
                          </span>
                        </div>

                        <div className={styles.kcItems}>
                          {order.items.map((item) => (
                            <div
                              key={item.cartItemId}
                              className={styles.kcItem}
                            >
                              <span className={styles.kcQty}>
                                ×{item.quantity}
                              </span>
                              <span>{item.name}</span>
                            </div>
                          ))}
                        </div>

                        {col.nextStatus && (
                          <button
                            className={styles.kcAction}
                            style={{
                              background: col.color + '20',
                              color: col.color,
                              borderColor: col.color + '40',
                            }}
                            onClick={() =>
                              updateOrderStatus(order.id, col.nextStatus!)
                            }
                          >
                            {col.nextLabel}
                            <ArrowRight size={16} weight="bold" />
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
