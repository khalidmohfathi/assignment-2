import { useEffect, useState } from 'react'
import { BookOpen, CircleAlert, LayoutGrid, LoaderCircle, Search, SearchX } from 'lucide-react'
import { getPosts } from '../api/posts'
import PostCard from '../components/PostCard'
import type { Post } from '../types/post'

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getPosts()
        setPosts(data)
      } catch {
        setError('Could not load posts. Please refresh the page.')
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  const visiblePosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  )
  const showFeatured = search.trim() === '' && visiblePosts.length > 0

  return (
    <>
      <section className="mb-9 border-b border-slate-200 pb-8 pt-5">
        <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
          <BookOpen size={17} aria-hidden="true" /> React Workshop
        </span>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Explore posts<span className="text-amber-500">.</span>
        </h1>
        <p className="max-w-xl text-slate-500">
          A small project to practice fetching data, routing, and search.
        </p>
      </section>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold"><LayoutGrid size={20} className="text-amber-600" aria-hidden="true" /> All posts</h2>
          <p className="text-sm text-slate-500">Select a post to read more</p>
        </div>
        <div className="relative">
          <Search size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            aria-label="Search posts"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-amber-500 sm:w-72"
            placeholder="Search by title..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      {loading && <p className="flex items-center justify-center gap-2 py-12 text-slate-500"><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Loading posts...</p>}
      {error && <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700"><CircleAlert size={18} aria-hidden="true" /> {error}</p>}
      {!loading && !error && visiblePosts.length === 0 && (
        <p className="flex items-center justify-center gap-2 rounded-xl bg-white p-8 text-center text-slate-500"><SearchX size={20} aria-hidden="true" /> No posts found.</p>
      )}
      {!loading && !error && visiblePosts.length > 0 && (
        <>
          {showFeatured && <div className="mb-5"><PostCard post={visiblePosts[0]} featured /></div>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(showFeatured ? visiblePosts.slice(1) : visiblePosts).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      )}
    </>
  )
}
