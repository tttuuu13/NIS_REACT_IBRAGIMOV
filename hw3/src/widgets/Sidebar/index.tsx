import React, { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface NavItem {
  to: string;
  label: string;
  icon: string;
}

const Sidebar: React.FC = () => {
  const { t } = useTranslation();

  const navItems: NavItem[] = [
    { to: '/', label: t('nav.dashboard'), icon: '' },
    { to: '/products', label: t('nav.products'), icon: '' },
    { to: '/profile', label: t('nav.profile'), icon: '' },
    { to: '/settings', label: t('nav.settings'), icon: '' },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <span className="sidebar__icon">{item.icon}</span>
            <span className="sidebar__label">{item.label}</span>
          </NavLink>
        ))}
        <NavLink
          to="/logout"
          className="sidebar__link sidebar__link--logout"
        >
          <span className="sidebar__icon"></span>
          <span className="sidebar__label">{t('nav.logout')}</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default memo(Sidebar);
