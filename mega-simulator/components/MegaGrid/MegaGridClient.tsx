"use client"

import React, { useState } from 'react'
import pricesData from '@/data/prices.json'
import MegaButton from '@/components/MegaButton/MegaButton'
import MegaGrid from './MegaGrid'
import MegaInput from '@/components/MegaInput/MegaInput'
import PriceSelector from '@/components/MegaPrice/PriceSelector'

export default function MegaGridClient() {
  const [maxSelections, setMaxSelections] = useState<number>(6)
  const [selected, setSelected] = useState<number[]>([])
  const [drawResult, setDrawResult] = useState<number[][] | null>(null)
  const [simulateCount, setSimulateCount] = useState<number>(1)
  const [totalSimulations, setTotalSimulations] = useState<number>(0)
  const [totalSpent, setTotalSpent] = useState<number>(0)

  const doDraw = (count = 1) => {
    const all: number[][] = []
    for (let t = 0; t < count; t++) {
      const draw = new Set<number>()
      while (draw.size < 6) draw.add(Math.floor(Math.random() * 60) + 1)
      all.push(Array.from(draw).sort((a, b) => a - b))
    }
    setDrawResult(all)
    setTotalSimulations(s => s + count)
    const pricePer = (pricesData.prices as Record<string, number>)[String(maxSelections)] ?? 0
    setTotalSpent(s => s + pricePer * count)
  }

  // drawResult now can be multiple draws; compute summary for first draw if needed
  const firstMatched = drawResult && drawResult[0] ? drawResult[0].filter(n => selected.includes(n)) : []
  const isWinFirst = drawResult && drawResult[0] ? firstMatched.length === drawResult[0].length && drawResult[0].length > 0 : false

  // compute matches for each draw and sort by matches descending
  const drawsWithMatches = drawResult ? drawResult.map(d => ({ draw: d, matched: d.filter(n => selected.includes(n)) })) : null
  const sortedDraws = drawsWithMatches ? drawsWithMatches.sort((a, b) => b.matched.length - a.matched.length) : null
  const largestMatch = sortedDraws && sortedDraws.length ? sortedDraws[0].matched.length : 0

  return (
    <div className="flex flex-col items-center">
      <MegaInput value={maxSelections} onChange={setMaxSelections} min={6} max={20} />
      <MegaGrid
        count={60}
        maxSelections={maxSelections}
        onSelectionChange={setSelected}
        renderItem={(n, active, onToggle) => (
          <MegaButton key={n} label={n} active={active} onToggle={onToggle} />
        )}
      />

    <PriceSelector value={maxSelections} onChange={setMaxSelections} quantity={simulateCount} />

      <div className="mt-10 w-full flex flex-col items-center">
        <div className="mb-3 flex flex-col items-center">
          <div className="flex flex-col items-center gap-2 mb-2">
            <div className="flex items-center gap-2">
              <button
                className="px-4 py-2 bg-white text-black rounded"
                onClick={() => doDraw(simulateCount)}
              >
                Simular
              </button>

              <label className="text-sm">Quantidade:</label>
              <input
                type="number"
                min={1}
                max={100}
                value={simulateCount}
                onChange={e => setSimulateCount(Math.max(1, Math.min(100, Number(e.target.value || 1))))}
                className="w-20 border-2 border-gray-300 rounded p-1"
              />
            </div>

            <div className="mt-2 text-xl">Total de simulações: {totalSimulations}</div>
            <div className="mt-1 text-xl">Total gasto: R$ {totalSpent.toLocaleString(undefined, {minimumFractionDigits:2})}</div>

            {/* show each draw on its own line */}
            {drawResult && (
              <>
                    <div className="mb-2 text-2xl font-extrabold">Maior acerto: {largestMatch}</div>
                    {(sortedDraws ?? []).map((item, idx) => {
                      const drawArr = item.draw
                      const matched = item.matched
                      const isWin = matched.length === drawArr.length
                      return (
                        <div key={idx} className="w-full flex flex-col items-center">
                          <div className="flex gap-2 mb-1">
                            {drawArr.map(n => (
                              <div key={n} className={`transition border-solid border-2 p-3 text-lg w-12 h-12 flex items-center justify-center ${matched.includes(n) ? 'bg-gray-700 text-white border-gray-400' : 'bg-white text-black border-black'}`}>
                                {n}
                              </div>
                            ))}
                          </div>
                          {/* <div className="text-sm">Acertos: {matched.length} {matched.length > 0 ? `(${matched.join(', ')})` : ''} {isWin ? <span className="font-bold text-green-600">Você ganhou!</span> : null}</div> */}
                        </div>
                      )
                    })}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
