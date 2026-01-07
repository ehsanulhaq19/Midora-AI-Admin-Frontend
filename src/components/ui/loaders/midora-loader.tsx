"use client"

import React from 'react'
import MidoraIcon from '@/icons/midora-icon'

const MidoraLoader: React.FC = () => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="flex flex-col items-center gap-3">
        <MidoraIcon className="w-12 h-12 text-[var(--tokens-color-text-text-brand)] animate-spin" />
        <div className="app-text-lg app-text-primary">Loading...</div>
      </div>
    </div>
  )
}

export default MidoraLoader
