import { ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Post } from '../types/post'

type PostCardProps = {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  return (
    <Link
      to={`/posts/${post.id}`}
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-amber-300 hover:shadow-lg ${featured ? 'grid md:grid-cols-2' : 'block'}`}
    >
      <img
        src={post.image}
        alt=""
        loading="lazy"
        className={featured ? 'h-64 w-full object-cover md:h-full' : 'h-44 w-full object-cover'}
      />
      <div className={featured ? 'flex flex-col justify-center p-7 sm:p-9' : 'p-5'}>
        <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
          {featured && <Star size={14} fill="currentColor" aria-hidden="true" />}
          {featured ? 'Featured post' : `Post #${post.id}`}
        </span>
        <h3 className={`my-3 line-clamp-2 font-bold capitalize group-hover:text-amber-700 ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>
          {post.title}
        </h3>
        <p className={`mb-5 text-sm leading-6 text-slate-500 ${featured ? 'line-clamp-3' : 'line-clamp-2'}`}>
          {post.body}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-800">
          Read more <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  )
}
