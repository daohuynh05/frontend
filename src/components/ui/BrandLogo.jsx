import React from 'react'
import { Link } from 'react-router-dom'

export default function BrandLogo({ to = '/', size = 'md', suffix = '' }) {
  const sizeClass =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl'

  return (
    <Link
      to={to}
      className={`inline-flex items-baseline font-extrabold tracking-tight select-none ${sizeClass}`}
      aria-label="Remarket"
    >
      <span className="text-[#F06428]">Re</span>
      <span className="text-[#111111]">market</span>
      {suffix && (
        <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-[#6B7280] border-l border-[#EAECEF] pl-2">
          {suffix}
        </span>
      )}
    </Link>
  )
}
