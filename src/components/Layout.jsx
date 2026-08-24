import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
          <h1 className="text-lg font-bold">My App</h1>
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/posts" className="hover:underline">Posts</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/effects" className="hover:underline">Effects</Link>
            <Link to="/hooks" className="hover:underline">Hooks</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto p-6">
        <Outlet />
      </main>

      <footer className="bg-gray-100 text-gray-700">
        <div className="max-w-4xl mx-auto p-4 text-center">
          © {new Date().getFullYear()} My App. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
