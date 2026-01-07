"use client"

import React from 'react'
import { usePathname } from 'next/navigation'
import { AdminSidebar } from '@/components/layout'
import MidoraLoader from './midora-loader'

const ADMIN_PREFIXES = [
  '/dashboard',
  '/users',
  '/payments',
  '/midora-products',
  '/model-configuration',
  '/admin',
  '/reports',
]

const LoadingShell: React.FC = () => {
  const pathname = usePathname() || '/'
  const isAdminRoute = ADMIN_PREFIXES.some((p) => pathname.startsWith(p))

  if (isAdminRoute) {
    return (
      <div className="flex h-screen bg-[color:var(--tokens-color-surface-surface-neutral)]">
        <AdminSidebar />
        <main className="flex-1 p-4">
          <div className="flex items-center justify-center h-full">
            <MidoraLoader />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen app-bg-primary flex items-center justify-center">
      <div className="app-text-lg app-text-primary">Loading...</div>
    </div>
  )
}

export default LoadingShell
