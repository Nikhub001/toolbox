import { useState } from 'react'

export default function Password() {
  const [len, setLen] = useState(16)
  const [upper, setUpper] = useState(true)
  const [lower, setLower] = useState(true)
  const [nums, setNums] = useState(true)
  const [syms, setSyms] = useState(false)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const [count, setCount] = useState(1)
  const [passwords, setPasswords] = useState([])

  const gen = () => {
    let chars = ''
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (lower) chars += 'abcdefghijklmnopqrstuvwxyz'
    if (nums) chars += '0123456789'
    if (syms) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    if (!chars) return
    const results = []
    for (let j = 0; j < count; j++) {
      let p = ''
      for (let i = 0; i < len; i++) p += chars[Math.floor(Math.random() * chars.length)]
      results.push(p)
    }
    setPassword(results[0])
    setPasswords(results)
    setCopied(false)
  }

  const copy = (p) => {
    navigator.clipboard.writeText(p || password)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const strength = !password ? 0 : password.length < 8 ? 1 : password.length < 12 ? 2 : password.length < 16 ? 3 : 4
  const strengthLabel = ['', 'Слабый', 'Средний', 'Хороший', 'Отличный']
  const strengthColor = ['', 'text-red-400', 'text-orange-400', 'text-yellow-400', 'text-green-400']

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Длина: {len} символов</label>
          <input type="range" min="6" max="64" value={len} onChange={e=>setLen(+e.target.value)} className="w-full accent-purple-500" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            ['Заглавные (A-Z)', upper, setUpper],
            ['Строчные (a-z)', lower, setLower],
            ['Цифры (0-9)', nums, setNums],
            ['Символы (!@#)', syms, setSyms],
          ].map(([label, val, setter]) => (
            <label key={label} className="flex items-center gap-2 cursor-pointer bg-gray-800/60 rounded-xl p-3 border border-gray-700/40">
              <input type="checkbox" checked={val} onChange={e=>setter(e.target.checked)} className="w-4 h-4 accent-purple-500" />
              <span className="text-gray-300 text-sm">{label}</span>
            </label>
          ))}
        </div>
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Количество паролей: {count}</label>
          <input type="range" min="1" max="10" value={count} onChange={e=>setCount(+e.target.value)} className="w-full accent-purple-500" />
        </div>
      </div>

      <button onClick={gen} className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all">
        🔑 Сгенерировать
      </button>

      {passwords.length > 0 && (
        <div className="space-y-2">
          {passwords.map((p, i) => (
            <div key={i} className="bg-gray-800/60 rounded-xl p-4 flex items-center justify-between gap-3">
              <code className="text-purple-300 font-mono text-sm flex-1 break-all">{p}</code>
              <button onClick={()=>copy(p)} className="text-gray-400 hover:text-white text-lg flex-shrink-0">📋</button>
            </div>
          ))}
          {password && (
            <div className="flex items-center justify-between">
              <span className={`text-sm font-semibold ${strengthColor[strength]}`}>Надёжность: {strengthLabel[strength]}</span>
              <button onClick={()=>copy()} className="text-sm text-purple-400 hover:text-purple-300">{copied ? '✅ Скопировано' : 'Скопировать первый'}</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
