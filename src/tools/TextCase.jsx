import { useState } from 'react'

export default function TextCase() {
  const [text, setText] = useState('')
  const [copied, setCopied] = useState('')

  const transforms = [
    { id: 'upper', label: 'ВЕРХНИЙ РЕГИСТР', fn: t => t.toUpperCase() },
    { id: 'lower', label: 'нижний регистр', fn: t => t.toLowerCase() },
    { id: 'title', label: 'Заглавные Слова', fn: t => t.replace(/\b\w/g, c => c.toUpperCase()) },
    { id: 'sentence', label: 'Предложение', fn: t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() },
    { id: 'camel', label: 'camelCase', fn: t => t.replace(/(?:^\w|[A-Z]|\b\w)/g, (w,i) => i===0 ? w.toLowerCase() : w.toUpperCase()).replace(/\s+/g,'') },
    { id: 'snake', label: 'snake_case', fn: t => t.toLowerCase().replace(/\s+/g,'_') },
    { id: 'kebab', label: 'kebab-case', fn: t => t.toLowerCase().replace(/\s+/g,'-') },
    { id: 'reverse', label: 'кинрО дивйортО', fn: t => t.split('').reverse().join('') },
  ]

  const copy = (val, id) => {
    navigator.clipboard.writeText(val)
    setCopied(id)
    setTimeout(() => setCopied(''), 1500)
  }

  return (
    <div className="space-y-6">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Введи текст для преобразования..."
        rows={4} className="w-full bg-gray-800/60 border border-gray-700/50 rounded-2xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-purple-500/60 resize-none" />

      {text && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {transforms.map(tr => {
            const result = tr.fn(text)
            return (
              <div key={tr.id} className="bg-gray-800/60 border border-gray-700/40 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-xs">{tr.label}</span>
                  <button onClick={() => copy(result, tr.id)} className="text-xs text-purple-400 hover:text-purple-300">
                    {copied === tr.id ? '✅' : '📋'}
                  </button>
                </div>
                <p className="text-white text-sm break-all">{result}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
