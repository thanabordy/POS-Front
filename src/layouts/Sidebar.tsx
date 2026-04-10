/* =====================================================
   Sidebar — แถบนำทางด้านซ้าย (ใช้ร่วมกันทุกหน้า)
   =====================================================
   Highlight active route + Tooltip แสดงชื่อเมนู
   ===================================================== */

import { useLocation, useNavigate } from 'react-router-dom';
import styles from './sidebar.module.css';
import {
  SquaresFour,
  MapTrifold,
  Receipt,
  CookingPot,
  ChartBar,
  Gear,
  SignOut,
} from '@phosphor-icons/react';

const navItems = [
  { path: '/', label: 'POS', icon: SquaresFour },
  { path: '/tables', label: 'Tables', icon: MapTrifold },
  { path: '/orders', label: 'Orders', icon: Receipt },
  { path: '/kitchen', label: 'Kitchen', icon: CookingPot },
  { path: '/reports', label: 'Reports', icon: ChartBar },
];

export const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>EP</div>

      {/* Navigation Items */}
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            onClick={() => navigate(item.path)}
            data-tooltip={item.label}
          >
            <Icon size={24} weight={isActive ? 'fill' : 'regular'} />
          </button>
        );
      })}

      {/* Spacer → Push bottom items down */}
      <div style={{ flex: 1 }} />

      {/* Settings */}
      <button className={styles.navItem} data-tooltip="Settings">
        <Gear size={24} />
      </button>

      {/* Logout */}
      <button className={styles.navItem} data-tooltip="Logout">
        <SignOut size={24} />
      </button>
    </nav>
  );
};
