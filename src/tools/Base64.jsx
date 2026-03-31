import { useState } from 'react'

export default function Base64() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState('encode')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = () => {
    setError('')
    try {
      if (mode === 'encode') setOutput(btoa(unescape(encodeURIComponent(input))))
      else setOutput(decodeURIComponent(escape(atob(input))))
    } catch(e) { setError('Ошибка: неверный формат входных данных'); setOutput('') }
  }

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),2000) }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[['encode','Кодировать'],['decode','Декодировать']].map(([m,l]) => (
          <button key={m} onClick={()=>{setMode(m);setOutput('');setError('')}}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${mode===m ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400'}`}>{l}</button>
        ))}
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-1 block">{mode === 'encode' ? 'Исходный текст' : 'Base64 строка'}</label>
        <textarea value={input} onChange={e=>{setInput(e.target.value);setError('')}} rows={5} placeholder={mode==='encode' ? 'Привет мир!' : 'SGVsbG8gV29ybGQ='}
          className="w-full bg-gray-800/60 border border-gray-700/50 rounded-2xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-purple-500/60 font-mono text-sm resize-none" />
      </div>

      <button onClick={convert} className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all">
        {mode === 'encode' ? '🔤 Закодировать' : '🔓 Декодировать'}
      </button>

      {error && <p className="text-red-400 text-sm">❌ {error}</p>}

      {output && (
        <div className="bg-gray-900/60 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-gray-400 text-sm">Результат</label>
            <button onClick={copy} className="text-sm text-purple-400 hover:text-purple-300">{copied ? '✅' : '📋 Копировать'}</button>
          </div>
          <p className="text-green-400 font-mono text-sm break-all">{output}</p>
        </div>
      )}
    </div>
  )
}
