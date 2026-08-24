import React from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import LoadingSpinner from '../components/shared/LoadingSpinner/LoadingSpinner'
import ErrorMessage from '../components/shared/ErrorMessage/ErrorMessage'
import Card from '../components/shared/Card/Card'

export default function Posts() {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts')

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error.message} />
  if (!posts || posts.length === 0) return <p>No posts found</p>

  return (
    <div className="grid gap-4">
      {posts.slice(0, 10).map(post => (
        <Card key={post.id} className="hover:shadow-lg">
          <Link to={`/posts/${post.id}`} className="no-underline text-inherit">
            <h3 className="font-semibold text-lg mb-1">{post.title}</h3>
            <p className="text-gray-600">{post.body.slice(0, 100)}{post.body.length > 100 ? '…' : ''}</p>
          </Link>
        </Card>
      ))}
    </div>
  )
}
