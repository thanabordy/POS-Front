/* =====================================================
   useCartStore — Zustand Store สำหรับจัดการตะกร้าสินค้า
   ===================================================== */

import { create } from 'zustand';
import { CartItem, Product, Order } from '../types';

interface CartState {
  items: CartItem[];
  activeTableId?: string;

  // Actions
  addItem: (product: Product, notes?: string) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;

  // Table / Dine-in Support
  loadTableOrders: (tableId: string, orders: Order[]) => void;
  markAsSent: (orderId: string) => void;

  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  activeTableId: undefined,

  addItem: (product, notes) =>
    set((state) => {
      // Find if there's an existing NEW item to increment (don't merge with already sent items)
      const existingIndex = state.items.findIndex(
        (item) => item.id === product.id && item.notes === notes && !item.isSent,
      );

      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return { items: updated };
      }

      const newItem: CartItem = {
        ...product,
        cartItemId: crypto.randomUUID(),
        quantity: 1,
        notes,
        isSent: false,
      };
      return { items: [...state.items, newItem] };
    }),

  removeItem: (cartItemId) =>
    set((state) => ({
      items: state.items.filter((item) => item.cartItemId !== cartItemId),
    })),

  updateQuantity: (cartItemId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return {
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        };
      }
      return {
        items: state.items.map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity } : item,
        ),
      };
    }),

  loadTableOrders: (tableId, orders) => {
    // รวม items จากทุก orders 
    const consolidatedItems: CartItem[] = [];
    orders.forEach(o => {
      o.items.forEach(item => {
        consolidatedItems.push({
          ...item,
          isSent: true,
          orderId: o.id,
          orderStatus: o.status
        });
      });
    });

    set({
      activeTableId: tableId,
      items: consolidatedItems,
    });
  },

  markAsSent: (orderId) =>
    set((state) => ({
      items: state.items.map((i) => (i.isSent ? i : { ...i, isSent: true, orderId: orderId, orderStatus: 'pending' })),
    })),

  clearCart: () =>
    set({ items: [], activeTableId: undefined }),

  getTotal: () =>
    get().items.reduce((total, item) => total + item.price * item.quantity, 0),
}));
