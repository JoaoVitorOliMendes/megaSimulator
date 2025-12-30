"use client"

import React from 'react'

type MegaInputProps = {
    classname?: string;
    value?: number;
    onChange?: (v: number) => void;
    min?: number;
    max?: number;
}

export default function MegaInput({ classname = '', value = 6, onChange, min = 6, max = 20 }: MegaInputProps) {
  return (
    <div className="mt-4 mb-4 w-full flex items-center justify-center">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-xl">Números: </span>
        <input
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={e => {
            const raw = e.target.value
            const num = Number(raw)
            if (Number.isNaN(num)) return
            const clamped = Math.max(min, Math.min(max, num))
            onChange?.(clamped)
          }}
          onBlur={() => {
            if (typeof value !== 'number' || Number.isNaN(value)) {
              onChange?.(min)
            } else if (value < min) {
              onChange?.(min)
            } else if (value > max) {
              onChange?.(max)
            }
          }}
          className={`border-2 border-gray-300 rounded pr-4 p-2 ${classname}`}
          aria-label="Maximum selections"
        />
        </div>
    </div>
  )
}
