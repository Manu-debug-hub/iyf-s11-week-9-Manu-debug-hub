import React from 'react'

function initialsFromName(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '??'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export default function Avatar({ src, name = '', size = 'medium' }) {
  const sizes = {
    small: 'w-8 h-8 text-sm',
    medium: 'w-12 h-12 text-base',
    large: 'w-16 h-16 text-lg',
  }
  const cls = sizes[size] || sizes.medium

  if (src) {
    return <img src={src} alt={name} className={`rounded-full object-cover ${cls}`} />
  }

  const bg = 'bg-gray-300 text-gray-700 flex items-center justify-center rounded-full'
  return <div className={`${bg} ${cls}`}>{initialsFromName(name)}</div>
}
