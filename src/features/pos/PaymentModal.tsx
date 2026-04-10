/* =====================================================
   PaymentModal — หน้าต่างชำระเงิน
   =====================================================
   แสดง:
   - สรุปรายการสินค้า
   - เลือกวิธีชำระ (Cash / QR / Card)
   - ใส่จำนวนเงินสด (ถ้าเลือก Cash)
   - แสดงเงินทอน
   - ปุ่มยืนยัน + animation สำเร็จ
   ===================================================== */

import { useState } from 'react';
import styles from './payment.module.css';
import { useCartStore } from '../../store/useCartStore';
import { useOrderStore } from '../../store/useOrderStore';
import { useTableStore } from '../../store/useTableStore';
import { PaymentMethod } from '../../types';
import {
  X,
  Money,
  QrCode,
  CreditCard,
  CheckCircle,
  Receipt,
} from '@phosphor-icons/react';

const TAX_RATE = 0.07;

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentModal = ({ isOpen, onClose }: PaymentModalProps) => {
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const activeTableId = useCartStore((s) => s.activeTableId);
  const { createOrder, getActiveOrdersByTable, updateOrderStatus } = useOrderStore();
  const updateTableStatus = useTableStore((s) => s.updateTableStatus);

  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [cashInput, setCashInput] = useState('');
  const [success, setSuccess] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState<{
    orderNumber: string;
    totalAmount: number;
    change?: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = getTotal();
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  const cashReceived = parseFloat(cashInput) || 0;
  const change = Math.round((cashReceived - total) * 100) / 100;
  const canPay =
    method !== 'cash' || (cashReceived >= total && cashInput !== '');

  const quickCashAmounts = [500, 1000, 2000, 5000];

  const handlePay = () => {
    if (!canPay) return;
    
    let baseOrderNumber = '';
    
    // Complete existing orders for this table
    if (activeTableId) {
      const activeOrders = getActiveOrdersByTable(activeTableId);
      activeOrders.forEach(o => {
        updateOrderStatus(o.id, 'completed');
        if (!baseOrderNumber) baseOrderNumber = o.orderNumber;
      });
      // เปลี่ยนสถานะโต๊ะเป็นกำลังทำความสะอาด
      updateTableStatus(activeTableId, 'cleaning');
    }
    
    // สร้างออเดอร์สำหรับของที่เพิ่งกดสั่ง (หรือถ้าไม่มีโต๊ะเลย)
    const newItems = items.filter(i => !i.isSent);
    if (!activeTableId || newItems.length > 0) {
      const orderItems = !activeTableId ? items : newItems;
      const order = createOrder(
        orderItems,
        method,
        activeTableId,
        method === 'cash' ? cashReceived : undefined,
      );
      updateOrderStatus(order.id, 'completed'); // ชำระสำเร็จแล้ว
      if (!baseOrderNumber) baseOrderNumber = order.orderNumber;
    }

    setReceiptOrder({
      orderNumber: `${baseOrderNumber}${activeTableId ? ' (Tab)' : ''}`,
      totalAmount: total,
      change: change > 0 && method === 'cash' ? change : 0,
    });
    
    clearCart();
    setSuccess(true);
  };

  const handleClose = () => {
    setSuccess(false);
    setReceiptOrder(null);
    setCashInput('');
    setMethod('cash');
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {success ? (
          /* ─── Success Screen ─── */
          <div className={styles.successScreen}>
            <div className={styles.successIcon}>
              <CheckCircle size={80} weight="fill" />
            </div>
            <h2 className={styles.successTitle}>Payment Successful!</h2>
            <p className={styles.successOrder}>
              {receiptOrder?.orderNumber}
            </p>
            <div className={styles.successAmount}>
              ฿{receiptOrder?.totalAmount.toLocaleString()}
            </div>
            {receiptOrder?.change !== undefined && receiptOrder.change > 0 && (
              <div className={styles.successChange}>
                Change: ฿{receiptOrder.change.toLocaleString()}
              </div>
            )}
            <button className={styles.receiptBtn} onClick={handleClose}>
              <Receipt size={20} />
              Done
            </button>
          </div>
        ) : (
          <>
            {/* ─── Header ─── */}
            <div className={styles.modalHeader}>
              <h2>Payment</h2>
              <button className={styles.closeBtn} onClick={handleClose}>
                <X size={22} />
              </button>
            </div>

            {/* ─── Items Summary ─── */}
            <div className={styles.itemsSummary}>
              {items.map((item) => (
                <div key={item.cartItemId} className={styles.summaryItem}>
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>
                    ฿{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
              <div className={styles.divider} />
              <div className={styles.summaryItem}>
                <span>Subtotal</span>
                <span>฿{subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.summaryItem}>
                <span>Tax (7%)</span>
                <span>
                  ฿{tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className={`${styles.summaryItem} ${styles.totalRow}`}>
                <span>Total</span>
                <span>฿{total.toLocaleString()}</span>
              </div>
            </div>

            {/* ─── Payment Methods ─── */}
            <div className={styles.methods}>
              <button
                className={`${styles.methodBtn} ${method === 'cash' ? styles.active : ''}`}
                onClick={() => setMethod('cash')}
              >
                <Money size={28} />
                <span>Cash</span>
              </button>
              <button
                className={`${styles.methodBtn} ${method === 'qrcode' ? styles.active : ''}`}
                onClick={() => setMethod('qrcode')}
              >
                <QrCode size={28} />
                <span>QR Code</span>
              </button>
              <button
                className={`${styles.methodBtn} ${method === 'card' ? styles.active : ''}`}
                onClick={() => setMethod('card')}
              >
                <CreditCard size={28} />
                <span>Card</span>
              </button>
            </div>

            {/* ─── Cash Input ─── */}
            {method === 'cash' && (
              <div className={styles.cashSection}>
                <label className={styles.cashLabel}>Cash Received</label>
                <input
                  type="number"
                  className={styles.cashInput}
                  value={cashInput}
                  onChange={(e) => setCashInput(e.target.value)}
                  placeholder="0.00"
                  autoFocus
                />
                <div className={styles.quickAmounts}>
                  {quickCashAmounts.map((amt) => (
                    <button
                      key={amt}
                      className={styles.quickBtn}
                      onClick={() => setCashInput(amt.toString())}
                    >
                      ฿{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
                {cashReceived > 0 && cashReceived >= total && (
                  <div className={styles.changeDisplay}>
                    Change: <strong>฿{change.toLocaleString()}</strong>
                  </div>
                )}
              </div>
            )}

            {/* ─── Confirm Button ─── */}
            <button
              className={styles.confirmBtn}
              disabled={!canPay}
              onClick={handlePay}
            >
              Confirm Payment — ฿{total.toLocaleString()}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
