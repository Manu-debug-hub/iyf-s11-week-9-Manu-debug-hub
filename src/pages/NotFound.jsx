import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">404 — Not Found</h2>
      <p className="mb-4">We couldn't find the page you're looking for.</p>
      <Link to="/" className="text-blue-600 underline">Go home</Link>
    </div>
  )
}
