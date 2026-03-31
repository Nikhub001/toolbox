import { useState, useMemo } from 'react'

export default function Loan() {
  const [amount, setAmount] = useState(100000)
  const [rate, setRate] = useState(12)
  const [term, setTerm] = useState(24)

  const result = useMemo(() => {
    if (!amount || !rate || !term) return null
    const r = rate / 100 / 12
    const n = term
    const payment = r === 0 ? amount/n : amount * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1)
    const total = payment * n
    const overpay = total - amount
    return { payment: payment.toFixed(2), total: total.toFixed(2), overpay: overpay.toFixed(2) }
  }, [amount, rate, term])

  const Inp = ({ label, value, onChange, suffix }) => (
    <div>
      <label className="text-gray-400 text-sm mb-1 block">{label}</label>
      <div className="relative">
        <input type="number" value={value} onChange={e=>onChange(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500" />
        {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">{suffix}</span>}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Inp label="Сумма кредита" value={amount} onChange={setAmount} suffix="₽" />
        <Inp label="Ставка в год" value={rate} onChange={setRate} suffix="%" />
        <Inp label="Срок" value={term} onChange={setTerm} suffix="мес" />
      </div>

      {result && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Ежемесячный платёж', value: Number(result.payment).toLocaleString() + ' ₽', color: 'text-purple-400' },
            { label: 'Общая сумма', value: Number(result.total).toLocaleString() + ' ₽', color: 'text-blue-400' },
            { label: 'Переплата', value: Number(result.overpay).toLocaleString() + ' ₽', color: 'text-red-400' },
          ].map(item => (
            <div key={item.label} className="bg-gray-800/60 border border-gray-700/40 rounded-2xl p-4 text-center">
              <div className={`text-xl font-black ${item.color}`}>{item.value}</div>
              <div className="text-gray-500 text-xs mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-gray-800/40 rounded-2xl p-4 text-gray-500 text-sm">
        💡 Расчёт ориентировочный. Аннуитетный платёж (равные ежемесячные выплаты).
      </div>
    </div>
  )
}
