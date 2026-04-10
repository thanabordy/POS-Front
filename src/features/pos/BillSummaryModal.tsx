import { useMemo } from 'react';
import styles from './pos.module.css';
import { CartItem } from '../../types';
import { X, Receipt, CreditCard } from '@phosphor-icons/react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  tableName: string;
  items: CartItem[];
  onConfirmPayment: () => void;
}

const TAX_RATE = 0.07;

export const BillSummaryModal = ({ isOpen, onClose, tableName, items, onConfirmPayment }: Props) => {
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose} style={{ zIndex: 1100 }}>
      <div className={styles.billModal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.billHeader}>
          <Receipt size={24} weight="bold" />
          <h2>Table {tableName} — Bill Summary</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.billBody}>
          <div className={styles.billItems}>
            {items.map((item, idx) => (
              <div key={`${item.cartItemId}-${idx}`} className={styles.billItemRow}>
                <div className={styles.billItemMain}>
                  <span className={styles.billItemQty}>x{item.quantity}</span>
                  <span className={styles.billItemName}>{item.name}</span>
                </div>
                <span className={styles.billItemPrice}>
                  ฿{(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.billFooter}>
            <div className={styles.billSummaryLine}>
              <span>Subtotal</span>
              <span>฿{subtotal.toLocaleString()}</span>
            </div>
            <div className={styles.billSummaryLine}>
              <span>Tax (7%)</span>
              <span>฿{tax.toLocaleString()}</span>
            </div>
            <div className={`${styles.billSummaryLine} ${styles.billTotal}`}>
              <span>Total Amount</span>
              <span>฿{total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className={styles.billActions}>
          <button className={styles.closeSummaryBtn} onClick={onClose}>
            Close
          </button>
          <button className={styles.payNowBtn} onClick={onConfirmPayment}>
            <CreditCard size={20} weight="bold" />
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};
