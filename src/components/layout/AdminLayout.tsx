'use client';

import React from 'react';
import { AdminSidebar } from './AdminSidebar';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar - Fixed on the left, responsive width */}
      <AdminSidebar />
      
      {/* Main Content Area - Responsive margin to account for sidebar */}
      <main className="flex-1 px-2 py-3 overflow-auto bg-white">
        {children}
      </main>
    </div>
  );
};
