import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { tools, categories } from './data/tools'

function ToolCard({ tool }) {
  return (
    <Link
      to={`/tool/${tool.id}`}
      className="group block rounded-2xl border border-gray-800/60 bg-gray-900/60 hover:border-purple-500/50 hover:bg-gray-800/60 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10 p-5"
    >
      <div className="text-3xl mb-3">{tool.icon}</div>
      <h3 className="font-bold text-white text-base mb-1 group-hover:text-purple-300 transition-colors">{tool.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{tool.desc}</p>
      <div className="flex flex-wrap gap-1 mt-3">
        {tool.tags.slice(0,3).map(t => (
          <span key={t} className="text-xs px-2 py-0.5 bg-gray-800/80 text-gray-500 rounded-full">{t}</span>
        ))}
      </div>
    </Link>
  )
}

export default function App() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('all')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return tools.filter(t =>
      (cat === 'all' || t.category === cat) &&
      (!q || t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.tags.some(tag => tag.toLowerCase().includes(q)))
    )
  }, [search, cat])

  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #0f0a1e 0%, #030712 50%, #0a0f1e 100%)'}}>
      {/* Glow orbs */}
      <div className="fixed -top-40 -left-40 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed top-20 -right-20 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-1/3 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="max-w-5xl mx-auto px-4 pt-16 pb-10 text-center">
          <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-700/40 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-5">
            <span>⚡</span> {tools.length} бесплатных инструментов
          </div>
          <h1 className="text-5xl sm:text-6xl font-black mb-4 bg-gradient-to-r from-white via-purple-300 to-pink-400 bg-clip-text text-transparent">
            🛠️ ToolBox
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Бесплатные онлайн инструменты для работы с изображениями, текстом, расчётами и дизайном
          </p>
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Поиск инструмента..."
              className="w-full bg-gray-800/80 border border-gray-700/50 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-gray-500 outline-none focus:border-purple-500/60 transition-all text-base"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-xl">×</button>
            )}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <div className="flex gap-2 flex-wrap justify-center">
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                cat === c.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-gray-800/60 text-gray-400 hover:text-white hover:bg-gray-700/60 border border-gray-700/40'
              }`}
            >
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tools grid */}
      <div className="max-w-5xl mx-auto px-4 pb-16">
        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 py-20">Ничего не найдено</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(t => <ToolCard key={t.id} tool={t} />)}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-8 text-center text-gray-600 text-sm">
        <p>🛠️ ToolBox — бесплатные онлайн инструменты</p>
      </footer>
    </div>
  )
}
