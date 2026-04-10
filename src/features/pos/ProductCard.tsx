/* =====================================================
   ProductCard — การ์ดแสดงเมนูอาหารแต่ละรายการ
   =====================================================
   คลิกที่การ์ด → เพิ่มสินค้าลงตะกร้าทันที
   ===================================================== */

import styles from './pos.module.css';
import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';

// ── Props ───────────────────────────────────────────────
interface ProductCardProps {
  product: Product;
}

// ── Component ───────────────────────────────────────────
export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleClick = () => addItem(product);

  return (
    <div
      className={`${styles.productCard} animate-fade-in`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
    >
      <img
        src={product.image}
        alt={product.name}
        className={styles.productImage}
        loading="lazy"
      />

      <div className={styles.productInfo}>
        <div className={styles.productName}>{product.name}</div>
        <div className={styles.productPrice}>
          ฿{product.price.toLocaleString()}
        </div>
      </div>
    </div>
  );
};
