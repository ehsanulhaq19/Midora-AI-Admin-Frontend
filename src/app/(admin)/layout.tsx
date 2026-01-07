"use client";

import { AdminSidebar } from "@/components/layout";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar - Fixed on the left, responsive width */}
      <AdminSidebar />

      {/* Main Content Area - Responsive margin to account for sidebar */}
      <main className="flex-1 px-4 py-3 overflow-auto bg-white">
        {children}
      </main>
    </div>
  );
}
