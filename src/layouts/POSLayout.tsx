/* =====================================================
   POSLayout — โครงสร้างหน้าจอ POS (ขายหน้าร้าน)
   =====================================================
   ประกอบด้วย 2 ส่วน (Sidebar แยกเป็น Shared Component แล้ว):
   1. MainContent → แสดงหมวดหมู่ + ตารางเมนูอาหาร (กลาง)
   2. CartPanel   → ตะกร้าสินค้าและสรุปบิล (ขวาสุด)
   ===================================================== */

import { useState } from 'react';
import styles from '../features/pos/pos.module.css';
import { mockCategories, mockProducts } from '../data/mockData';
import { ProductCard } from '../features/pos/ProductCard';
import { CartPanel } from '../features/pos/CartPanel';
import { PaymentModal } from '../features/pos/PaymentModal';
import { MagnifyingGlass } from '@phosphor-icons/react';

// ── Component ───────────────────────────────────────────
export const POSLayout = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [paymentOpen, setPaymentOpen] = useState(false);

  // กรองสินค้าตามหมวดหมู่และคำค้นหา
  const filteredProducts = mockProducts.filter((p) => {
    const matchCategory =
      activeCategory === 'all' || p.categoryId === activeCategory;
    const matchSearch =
      !search.trim() || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <div className={styles.posContent}>
        {/* ════════════════════════════════════════════════
            1) Main Content — เมนูอาหาร
            ════════════════════════════════════════════════ */}
        <main className={styles.mainContent}>
          {/* Header */}
          <div className={styles.header}>
            <h1 className={styles.headerTitle}>Easy POS</h1>
            <div className={styles.headerRight}>
              <div className={styles.searchBox}>
                <MagnifyingGlass size={16} className={styles.searchIcon} />
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Search menu..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className={styles.headerDate}>
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className={styles.categories}>
            <button
              className={`${styles.categoryPill} ${activeCategory === 'all' ? styles.active : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Items
            </button>

            {mockCategories.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.categoryPill} ${activeCategory === cat.id ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.icon && <span>{cat.icon}</span>} {cat.name}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className={styles.productGrid}>
            {filteredProducts.length === 0 ? (
              <div className={styles.emptyGrid}>No items found</div>
            ) : (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </main>

        {/* ════════════════════════════════════════════════
            2) Cart Panel — ตะกร้าสินค้า
            ════════════════════════════════════════════════ */}
        <CartPanel onPayClick={() => setPaymentOpen(true)} />
      </div>

      {/* ═══════ Payment Modal ═══════ */}
      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
      />
    </>
  );
};
