import { useEffect, useState } from 'react'
import { ArrowLeft, CircleAlert, LoaderCircle, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { getPost } from '../api/posts'
import type { Post } from '../types/post'

export default function PostDetailsPage() {
  const { id } = useParams()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPost() {
      setLoading(true)
      setError('')

      try {
        const data = await getPost(id!)
        setPost(data)
      } catch {
        setError('Could not load this post.')
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [id])

  return (
    <div className="mx-auto max-w-5xl pb-12">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-amber-700">
        <ArrowLeft size={16} /> All posts
      </Link>

      {loading && <p className="flex items-center gap-2 text-slate-500"><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Loading post...</p>}
      {error && <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700"><CircleAlert size={18} aria-hidden="true" /> {error}</p>}
      {!loading && !error && post && (
        <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-amber-700">Post #{post.id}</span>
            <h1 className="mb-6 mt-4 text-4xl font-bold capitalize leading-tight tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mb-8 flex items-center gap-2 text-sm text-slate-500"><UserRound size={17} aria-hidden="true" /> By Author #{post.userId}</p>
            <div className="h-px w-16 bg-amber-400" />
            <p className="mt-8 whitespace-pre-line text-lg leading-9 text-slate-700">{post.body}</p>
          </div>
          <img src={post.image} alt="" className="aspect-[4/3] w-full object-cover" />
        </article>
      )}
    </div>
  )
}
