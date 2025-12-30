"use client"

import React from 'react'
import pricesData from '@/data/prices.json'

type PriceSelectorProps = {
  value: number;
  onChange: (n: number) => void;
  quantity?: number; // number of bets
}

export default function PriceSelector({ value, onChange, quantity = 1 }: PriceSelectorProps) {
  const options = Object.keys(pricesData.prices).map(k => Number(k)).sort((a, b) => a - b)
  const pricePer = (pricesData.prices as Record<string, number>)[String(value)] ?? 0
  const total = pricePer * Math.max(1, quantity)

  return (
    <div className="mt-4 w-full flex flex-col items-center justify-center">
      <div className="flex items-center gap-2 text-sm">
        <span className="mt-10 text-xl">Preço: </span>
        <span className="mt-10 text-xl font-bold">R$ {pricePer.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <span className="mt-10 text-xl">Total: </span>
        <span className="mt-10 text-xl font-bold">R$ {total.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
      </div>
    </div>
  )
}
