import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import PostDetailsPage from './pages/PostDetailsPage'
import PostsPage from './pages/PostsPage'

function App() {
  return (
    <BrowserRouter>
      <div dir="ltr" className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
          <Routes>
            <Route path="/" element={<PostsPage />} />
            <Route path="/posts/:id" element={<PostDetailsPage />} />
            <Route path="*" element={
              <div className="py-20 text-center">
                <h1 className="mb-4 text-3xl font-bold">Page not found</h1>
                <Link to="/" className="text-amber-700">Back home</Link>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
