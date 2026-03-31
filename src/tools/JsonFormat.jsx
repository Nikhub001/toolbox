import { useState } from 'react'

export default function JsonFormat() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [indent, setIndent] = useState(2)

  const format = () => {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, indent))
      setError('')
    } catch(e) { setError(e.message) }
  }

  const minify = () => {
    try {
      setOutput(JSON.stringify(JSON.parse(input)))
      setError('')
    } catch(e) { setError(e.message) }
  }

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">JSON входные данные</label>
          <textarea value={input} onChange={e=>{setInput(e.target.value);setError('')}} placeholder={'{"key": "value"}'} rows={10}
            className="w-full bg-gray-800/60 border border-gray-700/50 rounded-2xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-purple-500/60 font-mono text-sm resize-none" />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-gray-400 text-sm">Результат</label>
            {output && <button onClick={copy} className="text-xs text-purple-400 hover:text-purple-300">{copied ? '✅' : '📋 Копировать'}</button>}
          </div>
          <textarea readOnly value={output} rows={10}
            className={`w-full bg-gray-900/60 border rounded-2xl px-4 py-3 text-green-400 font-mono text-sm resize-none outline-none ${error ? 'border-red-500/50' : 'border-gray-700/50'}`} />
          {error && <p className="text-red-400 text-sm mt-1">❌ {error}</p>}
        </div>
      </div>
      <div className="flex gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <label className="text-gray-400 text-sm">Отступ:</label>
          {[2,4].map(i => (
            <button key={i} onClick={() => setIndent(i)} className={`px-3 py-1 rounded-lg text-sm ${indent===i ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400'}`}>{i}</button>
          ))}
        </div>
        <button onClick={format} className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all">Форматировать</button>
        <button onClick={minify} className="px-6 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold rounded-xl transition-all">Минифицировать</button>
        <button onClick={() => {setInput('');setOutput('');setError('')}} className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-400 rounded-xl transition-all">Очистить</button>
      </div>
    </div>
  )
}
