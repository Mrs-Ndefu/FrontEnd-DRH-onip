// Layout.js
import React from 'react';// ton composant sidebar
import { Outlet } from 'react-router-dom';
import Navigation from '../Navigation/Navigation';

const Layout = () => {
  return (
    <div className="d-flex">
      <Navigation />
      <main className="flex-grow-1 p-4" style={{ marginLeft: '150px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
