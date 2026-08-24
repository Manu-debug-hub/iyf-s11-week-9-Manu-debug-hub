import React, { useEffect, useState } from 'react'

function WindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    function onResize() {
      setSize({ w: window.innerWidth, h: window.innerHeight })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return (
    <div className="p-2 border rounded">
      <div>Width: {size.w}px</div>
      <div>Height: {size.h}px</div>
    </div>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.body.className = theme
  }, [theme])

  return (
    <div className="flex items-center space-x-2">
      <button className="px-3 py-1 border rounded" onClick={() => setTheme('light')}>Light</button>
      <button className="px-3 py-1 border rounded" onClick={() => setTheme('dark')}>Dark</button>
      <div className="text-sm text-gray-600">Current: {theme}</div>
    </div>
  )
}

export default function EffectsDemo() {
  const [count, setCount] = useState(0)

  // 1: runs on every render
  useEffect(() => {
    console.log('Effect with no deps: runs every render')
  })

  // 2: runs on mount
  useEffect(() => {
    console.log('Mounted')
  }, [])

  // 3: keyed on count
  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  // 4: interval with cleanup
  useEffect(() => {
    const id = setInterval(() => console.log('tick'), 2000)
    return () => {
      clearInterval(id)
      console.log('Cleaned up!')
    }
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold">Counter (updates document.title)</h3>
        <div className="flex items-center space-x-2">
          <button onClick={() => setCount(c => c - 1)} className="px-2 py-1 border rounded">-</button>
          <div>{count}</div>
          <button onClick={() => setCount(c => c + 1)} className="px-2 py-1 border rounded">+</button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold">Window size</h3>
        <WindowSize />
      </div>

      <div>
        <h3 className="font-semibold">Theme toggle (uses localStorage)</h3>
        <ThemeToggle />
      </div>
    </div>
  )
}
