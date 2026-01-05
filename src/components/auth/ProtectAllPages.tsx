'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { AuthGuard } from './AuthGuard'

interface ProtectAllPagesProps {
  children: React.ReactNode
}

const publicPrefixes = ['/signup']

const ProtectAllPages: React.FC<ProtectAllPagesProps> = ({ children }) => {
  const pathname = usePathname() || '/'
//   const isPublic = publicPrefixes.some((prefix) => pathname.startsWith(prefix))
  const isPublic = true

  if (isPublic) return <>{children}</>

  return <AuthGuard>{children}</AuthGuard>
}

export default ProtectAllPages
