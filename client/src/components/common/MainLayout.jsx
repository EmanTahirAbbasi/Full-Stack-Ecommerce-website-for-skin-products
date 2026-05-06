import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Sidebar from './Sidebar';
import MobileMenu from './MobileMenu';

const MainLayout = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="bg-white font-sans overflow-x-hidden min-h-screen flex flex-col">
      {!isAdminRoute && (
        <>
          <Navbar />
          <Sidebar />
          <MobileMenu />
        </>
      )}
      <main className="flex-1 w-full">
        {children}
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default MainLayout;
