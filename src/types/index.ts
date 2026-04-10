/* =====================================================
   Types — โครงสร้างข้อมูลหลักของระบบ POS
   =====================================================
   ไฟล์นี้รวมทุก Interface ที่ใช้ร่วมกันทั้งโปรเจกต์
   เพื่อให้ Frontend & Backend (tRPC) ใช้โครงสร้างเดียวกัน
   ===================================================== */

/** หมวดหมู่อาหาร เช่น อาหารจานหลัก, เครื่องดื่ม */
export interface Category {
  id: string;
  name: string;
  icon?: string;
}

/** สินค้า / เมนูอาหาร */
export interface Product {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  stock?: number;
}

/** รายการสินค้าในตะกร้า (สืบทอดจาก Product + เพิ่มฟิลด์ตะกร้า) */
export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  notes?: string;
  isSent?: boolean;
  orderId?: string; // Tying this item to a specific ticket
  orderStatus?: OrderStatus; // Tracking if it's pending, cooking, etc.
  voidReason?: string; // Why the item was voided by manager
}

/** สถานะออเดอร์ */
export type OrderStatus = 'pending' | 'cooking' | 'ready' | 'served' | 'completed' | 'cancelled';

/** วิธีการชำระเงิน */
export type PaymentMethod = 'cash' | 'qrcode' | 'card';

/** ออเดอร์ */
export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  totalAmount: number;
  status: OrderStatus;
  timestamp: Date;
  paymentMethod?: PaymentMethod;
  tableId?: string;
  cashReceived?: number;
  change?: number;
}

/** สถานะโต๊ะ */
export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning';

/** โต๊ะ */
export interface RestaurantTable {
  id: string;
  number: number;
  seats: number;
  status: TableStatus;
  zone: string;
}

/** Kitchen Order Item — รายการอาหารที่ต้องทำในครัว */
export interface KitchenOrderItem {
  orderId: string;
  orderNumber: string;
  tableNumber?: number;
  items: CartItem[];
  status: 'new' | 'cooking' | 'ready';
  createdAt: Date;
  updatedAt: Date;
}
