/* =====================================================
   useTableStore — Zustand Store สำหรับจัดการโต๊ะ
   =====================================================
   หน้าที่:
   - เก็บสถานะโต๊ะทั้งหมดในร้าน
   - เปลี่ยนสถานะโต๊ะ (ว่าง / มีลูกค้า / จอง / ทำความสะอาด)
   ===================================================== */

import { create } from 'zustand';
import { RestaurantTable, TableStatus } from '../types';
import { mockTables } from '../data/mockData';

interface TableState {
  tables: RestaurantTable[];
  updateTableStatus: (tableId: string, status: TableStatus) => void;
  getTablesByZone: (zone: string) => RestaurantTable[];
  getAvailableCount: () => number;
  getOccupiedCount: () => number;
}

export const useTableStore = create<TableState>((set, get) => ({
  tables: [...mockTables],

  updateTableStatus: (tableId, status) =>
    set((state) => ({
      tables: state.tables.map((t) =>
        t.id === tableId
          ? { ...t, status }
          : t,
      ),
    })),

  getTablesByZone: (zone) =>
    zone === 'all' ? get().tables : get().tables.filter((t) => t.zone === zone),

  getAvailableCount: () => get().tables.filter((t) => t.status === 'available').length,
  getOccupiedCount: () => get().tables.filter((t) => t.status === 'occupied').length,
}));
