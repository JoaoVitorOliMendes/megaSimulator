"use client"

import React, { useState, useEffect } from 'react'

type MegaGridProps = {
    count?: number;
    maxSelections?: number;
    renderItem: (n: number, active: boolean, onToggle: (n: number) => void) => React.ReactNode;
    onSelectionChange?: (selected: number[]) => void;
}

export default function MegaGrid({ count = 60, maxSelections = 6, renderItem, onSelectionChange }: MegaGridProps) {
  const [selected, setSelected] = useState<number[]>([])

  const toggle = (n: number) => {
    setSelected(prev => {
      if (prev.includes(n)) return prev.filter(x => x !== n)
      if (prev.length < maxSelections) return [...prev, n]
      return [...prev.slice(1), n]
    })
  }

  // Trim selections when maxSelections is decreased externally
  useEffect(() => {
    setSelected(prev => {
      if (prev.length <= maxSelections) return prev
      return prev.slice(-maxSelections)
    })
  }, [maxSelections])

  const items = Array.from({ length: count }, (_, i) => i + 1)

  // notify parent when selection changes
  React.useEffect(() => {
    onSelectionChange?.(selected)
  }, [selected, onSelectionChange])

  return (
    <div className='grid grid-cols-10 grid-rows-6 gap-4'>
        {items.map(n => renderItem(n, selected.includes(n), toggle))}
    </div>
  )
}
