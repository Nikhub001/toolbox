import { useState } from 'react'

const Inp = ({ label, value, onChange, prefix, suffix }) => (
  <div>
    <label className="text-gray-400 text-sm mb-1 block">{label}</label>
    <div className="relative">
      {prefix && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">{prefix}</span>}
      <input type="number" value={value} onChange={e => onChange(e.target.value)}
        className={`w-full bg-gray-800 border border-gray-700 rounded-xl py-2.5 text-white outline-none focus:border-purple-500 ${prefix ? 'pl-8 pr-4' : suffix ? 'pl-4 pr-8' : 'px-4'}`} />
      {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">{suffix}</span>}
    </div>
  </div>
)

function Calc({ title, children }) {
  return (
    <div className="bg-gray-800/60 border border-gray-700/40 rounded-2xl p-5">
      <h3 className="text-white font-semibold mb-4">{title}</h3>
      {children}
    </div>
  )
}

export default function Percent() {
  const [a1, setA1] = useState(''); const [b1, setB1] = useState('')
  const [a2, setA2] = useState(''); const [b2, setB2] = useState('')
  const [a3, setA3] = useState(''); const [b3, setB3] = useState('')
  const [a4, setA4] = useState(''); const [b4, setB4] = useState('')

  const r1 = a1 && b1 ? (a1/100 * b1).toFixed(2) : ''
  const r2 = a2 && b2 ? (a2/b2*100).toFixed(2) : ''
  const r3 = a3 && b3 ? (+b3 + a3/100*b3).toFixed(2) : ''
  const r4 = a4 && b4 ? (b4 - a4/100*b4).toFixed(2) : ''

  const Res = ({ val, label }) => val ? (
    <div className="mt-3 bg-purple-900/30 border border-purple-700/30 rounded-xl p-3 text-center">
      <div className="text-purple-300 text-xs mb-1">{label}</div>
      <div className="text-white text-2xl font-black">{val}</div>
    </div>
  ) : null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Calc title="% от числа">
        <div className="space-y-3">
          <Inp label="Процент" value={a1} onChange={setA1} suffix="%" />
          <Inp label="Число" value={b1} onChange={setB1} />
          <Res val={r1} label={`${a1}% от ${b1} =`} />
        </div>
      </Calc>
      <Calc title="Число от числа (%)">
        <div className="space-y-3">
          <Inp label="Часть" value={a2} onChange={setA2} />
          <Inp label="Целое" value={b2} onChange={setB2} />
          <Res val={r2 ? r2 + '%' : ''} label="Результат" />
        </div>
      </Calc>
      <Calc title="Наценка">
        <div className="space-y-3">
          <Inp label="Наценка" value={a3} onChange={setA3} suffix="%" />
          <Inp label="Начальная цена" value={b3} onChange={setB3} />
          <Res val={r3} label="Цена с наценкой" />
        </div>
      </Calc>
      <Calc title="Скидка">
        <div className="space-y-3">
          <Inp label="Скидка" value={a4} onChange={setA4} suffix="%" />
          <Inp label="Начальная цена" value={b4} onChange={setB4} />
          <Res val={r4} label="Цена со скидкой" />
        </div>
      </Calc>
    </div>
  )
}
