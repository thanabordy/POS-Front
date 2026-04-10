/* =====================================================
   CartPanel — แผงตะกร้าสินค้า (ด้านขวาของหน้าจอ POS)
   =====================================================
   แสดง:
   - รายการสินค้าที่เลือก พร้อมปุ่มเพิ่ม/ลด/ลบ
   - สรุปยอดราคา + ภาษี
   - ปุ่มชำระเงิน
   ===================================================== */

import { useMemo } from 'react';
import styles from './pos.module.css';
import { useCartStore } from '../../store/useCartStore';
import { useOrderStore } from '../../store/useOrderStore';
import { useTableStore } from '../../store/useTableStore';
import { Minus, Plus, Trash, ShoppingCart, ShieldCheck } from '@phosphor-icons/react';
import { useState } from 'react';
import { ManagerVoidModal } from './ManagerVoidModal';

// ── ค่าคงที่ ────────────────────────────────────────────
const TAX_RATE = 0.07; // ภาษี 7%

// ── Props ───────────────────────────────────────────────
interface CartPanelProps {
  onPayClick?: () => void;
}

// ── Component ───────────────────────────────────────────
export const CartPanel = ({ onPayClick }: CartPanelProps) => {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const getTotal = useCartStore((state) => state.getTotal);
  const activeTableId = useCartStore((state) => state.activeTableId);
  const loadTableOrders = useCartStore((state) => state.loadTableOrders);

  const { createOrder, getActiveOrdersByTable, voidItem } = useOrderStore();
  const updateTableStatus = useTableStore((state) => state.updateTableStatus);
  const tables = useTableStore((state) => state.tables);

  const [voidModalOpen, setVoidModalOpen] = useState(false);
  const [selectedVoidItem, setSelectedVoidItem] = useState<{orderId: string, cartItemId: string, name: string} | null>(null);

  const activeTable = activeTableId ? tables.find(t => t.id === activeTableId) : null;

  // คำนวณยอดเงิน (จะคำนวณใหม่เฉพาะเมื่อ items เปลี่ยน)
  const subtotal = getTotal();
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  // สร้าง Order Number คงที่ไม่เปลี่ยนตอน re-render สำหรับไอเทมชุดใหม่
  const newItemsCount = items.filter(i => !i.isSent).length;
  const orderNumber = useMemo(() => Math.floor(Math.random() * 100000).toString().padStart(5, '0'), [items.length]); 

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSendOrder = () => {
    if (!activeTableId) return;
    
    const newItems = items.filter(i => !i.isSent);
    if (newItems.length > 0) {
      // สร้างบิลใบใหม่เฉพาะของสั่งใหม่
      createOrder(newItems, undefined, activeTableId, undefined);
      
      // อัปเดตผังโต๊ะ
      updateTableStatus(activeTableId, 'occupied');
      
      // ดึงข้อมูลโต๊ะล่าสุดมา Refresh ตะกร้า
      const activeOrders = getActiveOrdersByTable(activeTableId);
      loadTableOrders(activeTableId, activeOrders);
    }
  };

  const handleVoidItem = (orderId: string, cartItemId: string, reason?: string) => {
    if (!activeTableId) return;
    voidItem(orderId, cartItemId, reason);
    const activeOrders = getActiveOrdersByTable(activeTableId);
    loadTableOrders(activeTableId, activeOrders);
  };

  const openVoidModal = (orderId: string, cartItemId: string, name: string) => {
    setSelectedVoidItem({ orderId, cartItemId, name });
    setVoidModalOpen(true);
  };

  return (
    <div className={styles.cartPanel}>
      {/* ── Header ── */}
      <div className={styles.cartHeader}>
        <div className={styles.cartTitle}>
          <ShoppingCart size={20} weight="bold" />
          {activeTable ? `Table ${activeTable.number}` : 'Current Order'}
        </div>
        <div className={styles.cartHeaderRow}>
          <div className={styles.cartOrderNo}>{(newItemsCount > 0 && !activeTable) ? `#${orderNumber}` : ''}</div>
          {items.length > 0 && !activeTableId && (
            <button className={styles.clearBtn} onClick={clearCart}>
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* ── รายการสินค้า ── */}
      <div className={styles.cartItemsList}>
        {items.length === 0 ? (
          <div className={styles.emptyCart}>
            <ShoppingCart size={40} weight="thin" />
            <p>No items in cart</p>
            <small>Tap a product to add it</small>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.cartItemId} className={styles.cartItem}>
              <img
                src={item.image}
                alt={item.name}
                className={styles.cartItemImg}
              />

              <div className={styles.cartItemDetails}>
                <div className={styles.cartItemName}>{item.name}</div>
                <div className={styles.cartItemPrice}>
                  ฿{(item.price * item.quantity).toLocaleString()}
                </div>

                {/* การแสดงสถานะและการแก้ไข ── */}
                <div className={styles.cartItemControls}>
                  {item.isSent ? (
                    <>
                      <span className={`${styles.sentTag} ${item.orderStatus === 'cooking' ? styles.cookingTag : ''}`}>
                        {item.orderStatus === 'pending' ? 'Pending' : item.orderStatus === 'cooking' ? 'Cooking' : 'Ready'}
                      </span>
                      {item.orderId && (
                        item.orderStatus === 'pending' ? (
                          <button
                            className={styles.voidBtn}
                            onClick={() => handleVoidItem(item.orderId!, item.cartItemId)}
                          >
                            Cancel
                          </button>
                        ) : (
                          <button
                            className={styles.adminVoidBtn}
                            onClick={() => openVoidModal(item.orderId!, item.cartItemId, item.name)}
                          >
                            <ShieldCheck size={14} weight="bold" />
                            Void
                          </button>
                        )
                      )}
                    </>
                  ) : (
                    <>
                      <button
                        className={styles.qtyBtn}
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        aria-label={item.quantity <= 1 ? 'Remove item' : 'Decrease quantity'}
                      >
                        {item.quantity <= 1 ? (
                          <Trash size={14} color="#ef4444" />
                        ) : (
                          <Minus size={14} />
                        )}
                      </button>

                      <span className={styles.qtyValue}>{item.quantity}</span>

                      <button
                        className={styles.qtyBtn}
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── สรุปยอดเงิน ── */}
      <div className={styles.cartFooter}>
        <div className={styles.summaryRow}>
          <span>Subtotal ({totalItems} items)</span>
          <span>฿{subtotal.toLocaleString()}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Tax (7%)</span>
          <span>
            ฿{tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
        </div>
        <div className={`${styles.summaryRow} ${styles.total}`}>
          <span>Total</span>
          <span>฿{total.toLocaleString()}</span>
        </div>

        <div className={styles.actionButtons}>
          {(activeTableId && newItemsCount > 0) && (
            <button
              className={styles.sendButton}
              onClick={handleSendOrder}
            >
              Send Order
            </button>
          )}

          <button
            className={styles.payButton}
            disabled={items.length === 0}
            onClick={onPayClick}
          >
            Pay Bill — ฿{total.toLocaleString()}
          </button>
        </div>
      </div>
      {selectedVoidItem && (
        <ManagerVoidModal
          isOpen={voidModalOpen}
          onClose={() => setVoidModalOpen(false)}
          itemName={selectedVoidItem.name}
          onConfirm={(reason) => {
            handleVoidItem(selectedVoidItem.orderId, selectedVoidItem.cartItemId, reason);
            setVoidModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
