import React, { memo } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header';
import Sidebar from '../Sidebar';

const Layout: React.FC = () => (
  <div className="layout">
    <Header />
    <div className="layout__body">
      <Sidebar />
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  </div>
);

export default memo(Layout);
