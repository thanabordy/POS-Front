/* =====================================================
   useOrderStore — Zustand Store สำหรับจัดการออเดอร์
   =====================================================
   หน้าที่:
   - เก็บประวัติออเดอร์ทั้งหมด
   - สร้างออเดอร์ใหม่จากตะกร้า
   - เปลี่ยนสถานะออเดอร์
   ===================================================== */

import { create } from 'zustand';
import { Order, OrderStatus, PaymentMethod, CartItem } from '../types';
import { mockOrders } from '../data/mockData';

const TAX_RATE = 0.07;

interface OrderState {
  orders: Order[];
  createOrder: (
    items: CartItem[],
    paymentMethod?: PaymentMethod,
    tableId?: string,
    cashReceived?: number,
  ) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderItems: (orderId: string, newItems: CartItem[]) => void;
  voidItem: (orderId: string, cartItemId: string, reason?: string) => void;
  transferTableOrders: (oldTableId: string, newTableId: string) => void;
  getOrdersByStatus: (status: OrderStatus) => Order[];
  getOrderById: (orderId: string) => Order | undefined;
  getActiveOrdersByTable: (tableId: string) => Order[];
  getTodayRevenue: () => number;
  getTodayOrderCount: () => number;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [...mockOrders],

  createOrder: (items, paymentMethod, tableId, cashReceived) => {
    const subtotal = items.reduce((t, i) => t + i.price * i.quantity, 0);
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    const totalAmount = Math.round((subtotal + tax) * 100) / 100;
    const change = cashReceived ? Math.round((cashReceived - totalAmount) * 100) / 100 : undefined;

    const orderNum = (get().orders.length + 1).toString().padStart(5, '0');
    const newOrder: Order = {
      id: crypto.randomUUID(),
      orderNumber: `ORD-${orderNum}`,
      items: [...items],
      subtotal,
      tax,
      totalAmount,
      status: 'pending',
      timestamp: new Date(),
      paymentMethod,
      tableId,
      cashReceived,
      change,
    };

    set((state) => ({ orders: [newOrder, ...state.orders] }));
    return newOrder;
  },

  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status, timestamp: new Date() } : o,
      ),
    })),

  updateOrderItems: (orderId, newItems) =>
    set((state) => {
      return {
        orders: state.orders.map((o) => {
          if (o.id !== orderId) return o;
          const subtotal = newItems.reduce((t, i) => t + i.price * i.quantity, 0);
          const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
          const totalAmount = Math.round((subtotal + tax) * 100) / 100;
          return {
            ...o,
            items: newItems,
            subtotal,
            tax,
            totalAmount,
            timestamp: new Date(),
          };
        }),
      };
    }),

  voidItem: (orderId: string, cartItemId: string, reason?: string) =>
    set((state) => ({
      orders: state.orders.map((o) => {
        if (o.id !== orderId) return o;
        
        // ถ้าไม่มีเหตุผล (Cancel ปกติ) ต้องเป็น pending เท่านั้น
        if (!reason && o.status !== 'pending') return o;

        const itemToVoid = o.items.find((i) => i.cartItemId === cartItemId);
        if (!itemToVoid) return o;

        const newItems = o.items.filter((i) => i.cartItemId !== cartItemId);
        
        // ถ้าของหมดบิล ให้ cancel ออเดอร์นั้นไปเลย
        if (newItems.length === 0) {
          return {
            ...o,
            items: [],
            status: 'cancelled',
            totalAmount: 0,
            subtotal: 0,
            tax: 0,
            timestamp: new Date()
          };
        }

        const subtotal = newItems.reduce((t, i) => t + i.price * i.quantity, 0);
        const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
        const totalAmount = Math.round((subtotal + tax) * 100) / 100;

        return { ...o, items: newItems, subtotal, tax, totalAmount, timestamp: new Date() };
      }),
    })),

  transferTableOrders: (oldTableId, newTableId) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.tableId === oldTableId && o.status !== 'completed' && o.status !== 'cancelled'
          ? { ...o, tableId: newTableId }
          : o
      ),
    })),

  getOrdersByStatus: (status) => get().orders.filter((o) => o.status === status),

  getOrderById: (orderId) => get().orders.find((o) => o.id === orderId),

  getActiveOrdersByTable: (tableId) => 
    get().orders.filter((o) => o.tableId === tableId && o.status !== 'completed' && o.status !== 'cancelled'),

  getTodayRevenue: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return get()
      .orders.filter(
        (o) =>
          new Date(o.timestamp) >= today &&
          (o.status === 'completed' || o.status === 'cooking' || o.status === 'ready'),
      )
      .reduce((t, o) => t + o.totalAmount, 0);
  },

  getTodayOrderCount: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return get().orders.filter(
      (o) => new Date(o.timestamp) >= today && o.status !== 'cancelled',
    ).length;
  },
}));
