import React from 'react'

export function Button({ children, className = '', variant = 'primary', ...props }) {
  const base =
    'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition ' +
    'disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-orkio-cyan/50';

  const variants = {
    primary:
      'bg-gradient-to-r from-orkio-purple to-orkio-purple2 text-white hover:opacity-95 shadow-lg shadow-orkio-purple/20',
    ghost:
      'bg-white/5 text-orkio-200 hover:bg-white/10 border border-white/10',
    soft:
      'bg-orkio-800 text-orkio-200 hover:bg-orkio-700 border border-white/10',
  };

  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}
