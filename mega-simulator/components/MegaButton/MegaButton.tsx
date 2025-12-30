"use client"

import React from 'react'

type MegaButtonProps = {
    label: number;
    active?: boolean;
    onToggle?: (n: number) => void;
}

export default function MegaButton({ label, active = false, onToggle } : MegaButtonProps) {
    const runBtn = () => {
        console.log(`Button ${label} clicked`);
        onToggle?.(label)
    }

    return (
        <button
            className={`transition hover:bg-white hover:text-black border-solid border-2 p-1 p-md-3 text-xl ${active ? 'bg-white text-black border-black' : 'border-gray-300 text-white'}`}
            onClick={runBtn}
            aria-pressed={active}
        >
            { label }
        </button>
    )
}