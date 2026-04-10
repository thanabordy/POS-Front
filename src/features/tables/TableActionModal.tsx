import { useNavigate } from 'react-router-dom';
import styles from './tables.module.css';
import { RestaurantTable, TableStatus } from '../../types';
import { useTableStore } from '../../store/useTableStore';
import { useCartStore } from '../../store/useCartStore';
import { useOrderStore } from '../../store/useOrderStore';
import {
  X,
  ShoppingCart,
  Check,
  Users,
  Receipt,
  ClockCountdown,
  Broom,
  ArrowsLeftRight,
  CaretLeft,
} from '@phosphor-icons/react';
import { useState, useMemo } from 'react';
import { BillSummaryModal } from '../pos/BillSummaryModal';
import { PaymentModal } from '../pos/PaymentModal';

const TAX_RATE = 0.07;

interface Props {
  table: RestaurantTable | null;
  onClose: () => void;
}

export const TableActionModal = ({ table, onClose }: Props) => {
  const navigate = useNavigate();
  const updateTableStatus = useTableStore((s) => s.updateTableStatus);
  const tables = useTableStore((s) => s.tables);
  const getActiveOrdersByTable = useOrderStore((s) => s.getActiveOrdersByTable);
  const transferTableOrders = useOrderStore((s) => s.transferTableOrders);
  const loadTableOrders = useCartStore((s) => s.loadTableOrders);

  const [isTransferring, setIsTransferring] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  // ดึงรายการออเดอร์ (ขยับมาไว้ด้านบน hooks ห้ามอยู่หลัง return)
  const activeOrdersForTable = useMemo(() => {
    if (!table) return [];
    return getActiveOrdersByTable(table.id);
  }, [table, getActiveOrdersByTable]);

  // รวมรายการอาหารทั้งหมดของโต๊ะ
  const allItems = useMemo(() => {
    return activeOrdersForTable.flatMap(o => o.items);
  }, [activeOrdersForTable]);

  const subtotal = useMemo(() => 
    allItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  , [allItems]);

  const totalAmount = useMemo(() => 
    Math.round((subtotal + (subtotal * TAX_RATE)) * 100) / 100
  , [subtotal]);

  if (!table) return null;

  const activeOrders = activeOrdersForTable; // แค่ alias กลับมาใช้ชื่อเดิม

  const handleOpenOrder = () => {
    // Navigate to POS logic
    if (table.status === 'occupied') {
      const activeOrders = getActiveOrdersByTable(table.id);
      loadTableOrders(table.id, activeOrders);
    } else {
      // If available or other status, just go to POS as occupied
      updateTableStatus(table.id, 'occupied');
      loadTableOrders(table.id, []);
    }
    onClose();
    navigate(`/?tableId=${table.id}`);
  };

  const handlePayClick = () => {
    // ต้องโหลดออเดอร์เข้าไปใน Cart ก่อนจะเปิด PaymentModal (เพราะ PaymentModal ดึงของจาก Cart)
    loadTableOrders(table.id, activeOrders);
    setShowSummary(false);
    setShowPayment(true);
  };

  const handleStatusChange = (newStatus: TableStatus) => {
    updateTableStatus(table.id, newStatus);
    onClose();
  };

  const handleTransfer = (newTableId: string) => {
    transferTableOrders(table.id, newTableId);
    updateTableStatus(table.id, 'cleaning');
    updateTableStatus(newTableId, 'occupied');
    onClose();
  };

  const availableTables = tables.filter(t => t.status === 'available' || t.status === 'cleaning');

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Table {table.number} Actions</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.modalBody}>
          {isTransferring ? (
            <div className={styles.transferView}>
              <div className={styles.transferHeader}>
                <button className={styles.backBtn} onClick={() => setIsTransferring(false)}>
                  <CaretLeft size={20} /> Back
                </button>
                <span>Select new table</span>
              </div>
              <div className={styles.transferGrid}>
                {availableTables.length > 0 ? (
                  availableTables.map(t => (
                    <button key={t.id} className={styles.transferTableBtn} onClick={() => handleTransfer(t.id)}>
                      Table {t.number}
                    </button>
                  ))
                ) : (
                  <div style={{ color: 'var(--text-secondary)', textAlign: 'center', gridColumn: '1 / -1', padding: '1rem' }}>
                    No available tables
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <button className={styles.posButton} onClick={handleOpenOrder}>
                <ShoppingCart size={20} />
                {table.status === 'occupied' ? 'Open POS / Add Items' : 'Take New Order'}
              </button>

              {table.status === 'occupied' && (
                <div className={styles.billBrief}>
                  <div className={styles.billBriefInfo}>
                    <span className={styles.billBriefLabel}>Pending Bill</span>
                    <span className={styles.billBriefAmount}>฿{totalAmount.toLocaleString()}</span>
                  </div>
                  <button className={styles.checkBillBtn} onClick={() => setShowSummary(true)}>
                    <Receipt size={20} /> Check Bill
                  </button>
                </div>
              )}

              {table.status === 'occupied' && (
                <button className={styles.transferButton} onClick={() => setIsTransferring(true)}>
                  <ArrowsLeftRight size={20} />
                  Transfer Table
                </button>
              )}

              <div className={styles.divider}>or Change Status</div>

              <div className={styles.statusButtons}>
                <button
                  className={`${styles.statusBtn} ${table.status === 'available' ? styles.activeStatus : ''}`}
                  onClick={() => handleStatusChange('available')}
                >
                  <Check size={18} /> Available
                </button>
                <button
                  className={`${styles.statusBtn} ${table.status === 'occupied' ? styles.activeStatus : ''}`}
                  onClick={() => handleStatusChange('occupied')}
                >
                  <Users size={18} /> Occupied
                </button>
                <button
                  className={`${styles.statusBtn} ${table.status === 'reserved' ? styles.activeStatus : ''}`}
                  onClick={() => handleStatusChange('reserved')}
                >
                  <ClockCountdown size={18} /> Reserved
                </button>
                <button
                  className={`${styles.statusBtn} ${table.status === 'cleaning' ? styles.activeStatus : ''}`}
                  onClick={() => handleStatusChange('cleaning')}
                >
                  <Broom size={18} /> Cleaning
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <BillSummaryModal
        isOpen={showSummary}
        onClose={() => setShowSummary(false)}
        tableName={table.number.toString()}
        items={allItems}
        onConfirmPayment={handlePayClick}
      />

      <PaymentModal
        isOpen={showPayment}
        onClose={() => {
          setShowPayment(false);
          onClose(); // ปิด modal โต๊ะด้วยเมื่อจ่ายเสร็จ
        }}
      />
    </div>
  );
};
