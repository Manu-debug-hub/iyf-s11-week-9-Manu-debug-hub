import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function PostDetail() {
  const { postId } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!postId) return
    let cancelled = false
    setLoading(true)
    setError(null)
    setPost(null)

    ;(async () => {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
        const json = await res.json()
        if (!cancelled) setPost(json)
      } catch (err) {
        if (!cancelled) setError(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => { cancelled = true }
  }, [postId])

  return (
    <div>
      <Link to="/posts" className="text-blue-600 underline">Back to Posts</Link>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error.message}</p>}
      {post && (
        <article className="mt-4">
          <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
          <p className="text-gray-800">{post.body}</p>
        </article>
      )}
    </div>
  )
}
