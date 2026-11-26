import { Code2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
          <Code2 size={17} className="text-amber-600" /> Posts Explorer
        </span>
        <span>A small React workshop project</span>
      </div>
    </footer>
  )
}
