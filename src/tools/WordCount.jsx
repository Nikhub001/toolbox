import { useState, useMemo } from 'react'

export default function WordCount() {
  const [text, setText] = useState('')

  const stats = useMemo(() => {
    if (!text) return { words: 0, chars: 0, charsNoSpace: 0, sentences: 0, paragraphs: 0, readTime: 0 }
    const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0
    const chars = text.length
    const charsNoSpace = text.replace(/\s/g, '').length
    const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length
    const paragraphs = text.split(/\n\s*\n/).filter(Boolean).length
    const readTime = Math.ceil(words / 200)
    return { words, chars, charsNoSpace, sentences, paragraphs, readTime }
  }, [text])

  const statItems = [
    { label: 'Слова', value: stats.words, icon: '📝' },
    { label: 'Символы', value: stats.chars, icon: '🔤' },
    { label: 'Без пробелов', value: stats.charsNoSpace, icon: '✂️' },
    { label: 'Предложения', value: stats.sentences, icon: '📄' },
    { label: 'Абзацы', value: stats.paragraphs, icon: '¶' },
    { label: 'Мин. чтения', value: stats.readTime, icon: '⏱️' },
  ]

  return (
    <div className="space-y-6">
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Вставь или напиши текст здесь..."
        rows={8}
        className="w-full bg-gray-800/60 border border-gray-700/50 rounded-2xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-purple-500/60 transition-all resize-none text-base"
      />
      <div className="grid grid-cols-3 gap-3">
        {statItems.map(s => (
          <div key={s.label} className="bg-gray-800/60 border border-gray-700/40 rounded-2xl p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-black text-white">{s.value}</div>
            <div className="text-gray-500 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      {text && (
        <button onClick={() => setText('')} className="w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white rounded-xl transition-all text-sm">
          Очистить
        </button>
      )}
    </div>
  )
}
