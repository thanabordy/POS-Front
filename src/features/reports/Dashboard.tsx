/* =====================================================
   Dashboard — หน้ารายงานสรุปยอดขาย
   =====================================================
   แสดง:
   - KPI cards (Revenue, Orders, Avg Order, Top Item)
   - Bar chart (ยอดขายต่อชั่วโมง)
   - Top selling items ranking
   ===================================================== */

import { useMemo } from 'react';
import styles from './reports.module.css';
import { useOrderStore } from '../../store/useOrderStore';
import { useTableStore } from '../../store/useTableStore';
import {
  CurrencyDollar,
  Receipt,
  ChartLineUp,
  MapTrifold,
  TrendUp,
  Crown,
} from '@phosphor-icons/react';

export const Dashboard = () => {
  const orders = useOrderStore((s) => s.orders);
  const getTodayRevenue = useOrderStore((s) => s.getTodayRevenue);
  const getTodayOrderCount = useOrderStore((s) => s.getTodayOrderCount);
  const tables = useTableStore((s) => s.tables);

  const revenue = getTodayRevenue();
  const orderCount = getTodayOrderCount();
  const avgOrder = orderCount > 0 ? revenue / orderCount : 0;
  const occupiedTables = tables.filter((t) => t.status === 'occupied').length;

  // Top selling items
  const topItems = useMemo(() => {
    const itemMap = new Map<string, { name: string; qty: number; revenue: number }>();
    orders
      .filter((o) => o.status !== 'cancelled')
      .forEach((o) => {
        o.items.forEach((item) => {
          const existing = itemMap.get(item.id) ?? {
            name: item.name,
            qty: 0,
            revenue: 0,
          };
          existing.qty += item.quantity;
          existing.revenue += item.price * item.quantity;
          itemMap.set(item.id, existing);
        });
      });
    return Array.from(itemMap.values())
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);
  }, [orders]);

  const maxQty = topItems.length > 0 ? topItems[0].qty : 1;

  // Hourly revenue chart data (simple CSS-based bar chart)
  const hourlyData = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      label: `${i.toString().padStart(2, '0')}:00`,
      value: 0,
    }));
    orders
      .filter((o) => o.status !== 'cancelled')
      .forEach((o) => {
        const h = new Date(o.timestamp).getHours();
        hours[h].value += o.totalAmount;
      });
    return hours;
  }, [orders]);

  const maxHourly = Math.max(...hourlyData.map((h) => h.value), 1);

  const kpis = [
    {
      label: "Today's Revenue",
      value: `฿${revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      icon: CurrencyDollar,
      color: '#10b981',
    },
    {
      label: 'Total Orders',
      value: orderCount.toString(),
      icon: Receipt,
      color: '#3b82f6',
    },
    {
      label: 'Avg. Order',
      value: `฿${avgOrder.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      icon: ChartLineUp,
      color: '#f59e0b',
    },
    {
      label: 'Tables Occupied',
      value: `${occupiedTables}/${tables.length}`,
      icon: MapTrifold,
      color: '#8b5cf6',
    },
  ];

  return (
    <div className={styles.container}>
      {/* ─── Header ─── */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* ─── KPI Cards ─── */}
      <div className={styles.kpiGrid}>
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className={styles.kpiCard}>
              <div
                className={styles.kpiIcon}
                style={{ background: kpi.color + '18', color: kpi.color }}
              >
                <Icon size={24} weight="duotone" />
              </div>
              <div>
                <div className={styles.kpiLabel}>{kpi.label}</div>
                <div className={styles.kpiValue}>{kpi.value}</div>
              </div>
              <TrendUp
                size={18}
                className={styles.kpiTrend}
                style={{ color: kpi.color }}
              />
            </div>
          );
        })}
      </div>

      <div className={styles.panels}>
        {/* ─── Hourly Revenue Chart ─── */}
        <div className={styles.chartPanel}>
          <h2 className={styles.panelTitle}>Hourly Revenue</h2>
          <div className={styles.barChart}>
            {hourlyData
              .filter((h) => h.hour >= 8 && h.hour <= 22)
              .map((h) => (
                <div key={h.hour} className={styles.barGroup}>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.bar}
                      style={{
                        height: `${(h.value / maxHourly) * 100}%`,
                      }}
                    />
                  </div>
                  <span className={styles.barLabel}>
                    {h.hour.toString().padStart(2, '0')}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* ─── Top Selling Items ─── */}
        <div className={styles.topPanel}>
          <h2 className={styles.panelTitle}>
            <Crown size={20} color="#f59e0b" weight="fill" />
            Top Selling Items
          </h2>
          <div className={styles.topList}>
            {topItems.length === 0 ? (
              <div className={styles.emptyState}>No data yet</div>
            ) : (
              topItems.map((item, i) => (
                <div key={item.name} className={styles.topItem}>
                  <span className={styles.topRank} data-rank={i + 1}>
                    {i + 1}
                  </span>
                  <div className={styles.topInfo}>
                    <div className={styles.topName}>{item.name}</div>
                    <div className={styles.topBar}>
                      <div
                        className={styles.topProgress}
                        style={{ width: `${(item.qty / maxQty) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className={styles.topStats}>
                    <span className={styles.topQty}>{item.qty} sold</span>
                    <span className={styles.topRev}>
                      ฿{item.revenue.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
