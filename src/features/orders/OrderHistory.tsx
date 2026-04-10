/* =====================================================
   OrderHistory — หน้าประวัติออเดอร์
   =====================================================
   แสดงรายการออเดอร์ทั้งหมด พร้อม Search & Filter
   ===================================================== */

import { useState, useMemo } from 'react';
import styles from './orders.module.css';
import { useOrderStore } from '../../store/useOrderStore';
import { OrderStatus } from '../../types';
import {
  MagnifyingGlass,
  Clock,
  CookingPot,
  CheckCircle,
  XCircle,
  Hamburger,
} from '@phosphor-icons/react';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All Orders' },
  { key: 'pending', label: 'Pending' },
  { key: 'cooking', label: 'Cooking' },
  { key: 'ready', label: 'Ready' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
];

const statusBadge: Record<
  OrderStatus,
  { color: string; bg: string; icon: typeof Clock }
> = {
  pending: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', icon: Clock },
  cooking: {
    color: '#3b82f6',
    bg: 'rgba(59,130,246,0.15)',
    icon: CookingPot,
  },
  ready: {
    color: '#10b981',
    bg: 'rgba(16,185,129,0.15)',
    icon: Hamburger,
  },
  served: {
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.15)',
    icon: CheckCircle,
  },
  completed: {
    color: '#6ee7b7',
    bg: 'rgba(110,231,183,0.1)',
    icon: CheckCircle,
  },
  cancelled: {
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.15)',
    icon: XCircle,
  },
};

export const OrderHistory = () => {
  const orders = useOrderStore((s) => s.orders);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = orders;
    if (activeTab !== 'all') {
      list = list.filter((o) => o.status === activeTab);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.items.some((i) => i.name.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [orders, activeTab, search]);

  return (
    <div className={styles.container}>
      {/* ─── Header ─── */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Order History</h1>
          <p className={styles.subtitle}>{orders.length} total orders</p>
        </div>
        <div className={styles.searchBox}>
          <MagnifyingGlass size={18} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search order number or item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ─── Status Tabs ─── */}
      <div className={styles.tabs}>
        {statusTabs.map((tab) => (
          <button
            key={tab.key}
            className={`${styles.tab} ${activeTab === tab.key ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            {tab.key !== 'all' && (
              <span className={styles.tabCount}>
                {orders.filter((o) => o.status === tab.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ─── Order List ─── */}
      <div className={styles.list}>
        {filtered.length === 0 ? (
          <div className={styles.emptyState}>No orders found</div>
        ) : (
          filtered.map((order) => {
            const badge = statusBadge[order.status];
            const Icon = badge.icon;
            return (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderTop}>
                  <div className={styles.orderNum}>
                    #{order.orderNumber}
                  </div>
                  <div
                    className={styles.badge}
                    style={{ color: badge.color, background: badge.bg }}
                  >
                    <Icon size={14} weight="bold" />
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </div>
                </div>

                <div className={styles.orderItems}>
                  {order.items.map((item) => (
                    <span key={item.cartItemId} className={styles.itemChip}>
                      {item.name} ×{item.quantity}
                    </span>
                  ))}
                </div>

                <div className={styles.orderBottom}>
                  <span className={styles.orderTime}>
                    {new Date(order.timestamp).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {order.paymentMethod && (
                    <span className={styles.payMethod}>
                      {order.paymentMethod === 'cash'
                        ? '💵 Cash'
                        : order.paymentMethod === 'qrcode'
                          ? '📱 QR'
                          : '💳 Card'}
                    </span>
                  )}
                  <span className={styles.orderTotal}>
                    ฿{order.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
