import { useState, useEffect } from 'react'

const CURRENCIES = ['USD','EUR','RUB','BYN','UAH','KZT','GBP','CNY','JPY','TRY']

export default function Currency() {
  const [rates, setRates] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('RUB')
  const [amount, setAmount] = useState(100)

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(r => r.json())
      .then(d => { setRates(d.rates); setLoading(false) })
      .catch(() => { setError('Не удалось загрузить курсы. Проверь интернет.'); setLoading(false) })
  }, [])

  const convert = () => {
    if (!rates[from] || !rates[to]) return ''
    const usd = amount / rates[from]
    return (usd * rates[to]).toFixed(4)
  }

  const swap = () => { setFrom(to); setTo(from) }

  const flagMap = { USD:'🇺🇸',EUR:'🇪🇺',RUB:'🇷🇺',BYN:'🇧🇾',UAH:'🇺🇦',KZT:'🇰🇿',GBP:'🇬🇧',CNY:'🇨🇳',JPY:'🇯🇵',TRY:'🇹🇷' }

  const Sel = ({ value, onChange }) => (
    <select value={value} onChange={e=>onChange(e.target.value)}
      className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-white outline-none focus:border-purple-500 text-base">
      {CURRENCIES.map(c => <option key={c} value={c}>{flagMap[c]} {c}</option>)}
    </select>
  )

  if (loading) return <div className="text-center py-10 text-gray-400">Загружаю курсы...</div>
  if (error) return <div className="text-center py-10 text-red-400">{error}</div>

  return (
    <div className="space-y-6">
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label className="text-gray-400 text-sm mb-1 block">Сумма</label>
          <input type="number" value={amount} onChange={e=>setAmount(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500 text-lg font-semibold" />
        </div>
        <Sel value={from} onChange={setFrom} />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-700" />
        <button onClick={swap} className="text-2xl hover:scale-110 transition-transform">🔄</button>
        <div className="flex-1 h-px bg-gray-700" />
      </div>

      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label className="text-gray-400 text-sm mb-1 block">Результат</label>
          <div className="bg-gray-900/60 border border-purple-500/30 rounded-xl px-4 py-2.5 text-purple-300 text-lg font-bold">
            {convert() || '—'}
          </div>
        </div>
        <Sel value={to} onChange={setTo} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[1,10,100,1000].map(v => (
          <button key={v} onClick={() => setAmount(v)}
            className={`py-2 rounded-xl text-sm transition-all ${amount==v ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}>
            {v} {from}
          </button>
        ))}
      </div>

      <div className="text-gray-600 text-xs text-center">Курсы: exchangerate-api.com</div>
    </div>
  )
}
