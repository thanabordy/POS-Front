/* =====================================================
   App — Root Component (Router + Layout)
   =====================================================
   ประกอบด้วย:
   - React Router สำหรับจัดการหน้า
   - Sidebar ซ้ายมือ (แชร์ทุกหน้า)
   - Content area ขวามือ (Switch ตาม Route)
   ===================================================== */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './layouts/Sidebar';
import { POSLayout } from './layouts/POSLayout';
import { TableView } from './features/tables/TableView';
import { OrderHistory } from './features/orders/OrderHistory';
import { KitchenDisplay } from './features/kitchen/KitchenDisplay';
import { Dashboard } from './features/reports/Dashboard';

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <Routes>
            <Route path="/" element={<POSLayout />} />
            <Route path="/tables" element={<TableView />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/kitchen" element={<KitchenDisplay />} />
            <Route path="/reports" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
