import React from 'react'

export function Card({ children, className = '' }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 ${className}`}>
      {children}
    </div>
  );
}
