/* =====================================================
   TableView — หน้าจัดการโต๊ะร้านอาหาร
   =====================================================
   แสดงผังโต๊ะแบบ Grid พร้อมสถานะสีสัน
   คลิกเพื่อเปลี่ยนสถานะโต๊ะ
   ===================================================== */

import { useState } from 'react';
import styles from './tables.module.css';
import { useTableStore } from '../../store/useTableStore';
import { TableStatus, RestaurantTable } from '../../types';
import { TableActionModal } from './TableActionModal';
import {
  Users,
  ClockCountdown,
  Broom,
  Check,
  MapTrifold,
} from '@phosphor-icons/react';

const zones = ['all', 'Indoor', 'Outdoor', 'VIP'];

const statusConfig: Record<
  TableStatus,
  { label: string; color: string; icon: typeof Users }
> = {
  available: { label: 'Available', color: '#10b981', icon: Check },
  occupied: { label: 'Occupied', color: '#ef4444', icon: Users },
  reserved: { label: 'Reserved', color: '#f59e0b', icon: ClockCountdown },
  cleaning: { label: 'Cleaning', color: '#8b5cf6', icon: Broom },
};

export const TableView = () => {
  const tables = useTableStore((s) => s.tables);
  const getAvailableCount = useTableStore((s) => s.getAvailableCount);
  const getOccupiedCount = useTableStore((s) => s.getOccupiedCount);
  
  const [activeZone, setActiveZone] = useState('all');
  const [selectedTable, setSelectedTable] = useState<RestaurantTable | null>(null);

  const filtered =
    activeZone === 'all'
      ? tables
      : tables.filter((t) => t.zone === activeZone);

  const handleTableClick = (table: RestaurantTable) => {
    setSelectedTable(table);
  };

  return (
    <div className={styles.container}>
      {/* ─── Header ─── */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Table Management</h1>
          <p className={styles.subtitle}>
            {getAvailableCount()} available · {getOccupiedCount()} occupied ·{' '}
            {tables.length} total
          </p>
        </div>
      </div>

      {/* ─── Status Legend ─── */}
      <div className={styles.legend}>
        {Object.entries(statusConfig).map(([key, cfg]) => (
          <div key={key} className={styles.legendItem}>
            <span
              className={styles.legendDot}
              style={{ background: cfg.color }}
            />
            {cfg.label}
          </div>
        ))}
      </div>

      {/* ─── Zone Filter ─── */}
      <div className={styles.zones}>
        {zones.map((zone) => (
          <button
            key={zone}
            className={`${styles.zonePill} ${activeZone === zone ? styles.active : ''}`}
            onClick={() => setActiveZone(zone)}
          >
            {zone === 'all' ? 'All Zones' : zone}
          </button>
        ))}
      </div>

      {/* ─── Table Grid ─── */}
      <div className={styles.grid}>
        {filtered.map((table) => {
          const cfg = statusConfig[table.status];
          const Icon = cfg.icon;
          return (
            <div
              key={table.id}
              className={styles.tableCard}
              style={{ borderColor: cfg.color + '55' }}
              onClick={() => handleTableClick(table)}
            >
              <div
                className={styles.tableStatus}
                style={{ background: cfg.color + '22', color: cfg.color }}
              >
                <Icon size={14} weight="bold" />
                {cfg.label}
              </div>

              <div className={styles.tableNumber}>
                <MapTrifold size={32} color={cfg.color} weight="duotone" />
                <span className={styles.tableNum}>{table.number}</span>
              </div>

              <div className={styles.tableInfo}>
                <span className={styles.tableSeats}>{table.seats} seats</span>
                <span className={styles.tableZone}>{table.zone}</span>
              </div>
            </div>
          );
        })}
      </div>

      <TableActionModal table={selectedTable} onClose={() => setSelectedTable(null)} />
    </div>
  );
};
