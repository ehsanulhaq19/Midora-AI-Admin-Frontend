"use client";

import { AdminSidebar } from "@/components/layout";
import { AuthGuard } from "@/components/auth/AuthGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-white">
        {/* Sidebar - Fixed on the left, responsive width */}
        <AdminSidebar />

        {/* Main Content Area - Responsive margin to account for sidebar */}
        <main className="flex-1 px-4 py-3 overflow-auto bg-[color:var(--tokens-color-surface-surface-primary)]">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
