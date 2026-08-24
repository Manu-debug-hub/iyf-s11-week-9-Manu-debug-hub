import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Posts from './pages/Posts'
import PostDetail from './pages/PostDetail'
import About from './pages/About'
import NotFound from './pages/NotFound'
import EffectsDemo from './pages/EffectsDemo'
import HooksDemo from './pages/HooksDemo'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="posts" element={<Posts />} />
        <Route path="posts/:postId" element={<PostDetail />} />
        <Route path="about" element={<About />} />
        <Route path="effects" element={<EffectsDemo />} />
        <Route path="hooks" element={<HooksDemo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
