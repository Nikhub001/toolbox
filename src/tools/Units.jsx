import { useState } from 'react'

const categories = {
  length: {
    label: '📏 Длина',
    units: { Метры:1, Километры:0.001, Сантиметры:100, Миллиметры:1000, Дюймы:39.3701, Футы:3.28084, Мили:0.000621371, Ярды:1.09361 }
  },
  weight: {
    label: '⚖️ Вес',
    units: { Килограммы:1, Граммы:1000, Миллиграммы:1e6, Тонны:0.001, Фунты:2.20462, Унции:35.274 }
  },
  temp: {
    label: '🌡️ Температура',
    special: true,
    units: ['Цельсий', 'Фаренгейт', 'Кельвин']
  },
  area: {
    label: '📐 Площадь',
    units: { 'м²':1, 'км²':1e-6, 'см²':10000, 'мм²':1e6, Гектары:0.0001, Акры:0.000247105 }
  },
  volume: {
    label: '🫙 Объём',
    units: { Литры:1, Миллилитры:1000, 'м³':0.001, Галлоны:0.264172, Пинты:2.11338 }
  }
}

const convertTemp = (val, from, to) => {
  let c = from === 'Цельсий' ? +val : from === 'Фаренгейт' ? (+val-32)*5/9 : +val-273.15
  if (to === 'Цельсий') return c.toFixed(4)
  if (to === 'Фаренгейт') return (c*9/5+32).toFixed(4)
  return (c+273.15).toFixed(4)
}

export default function Units() {
  const [cat, setCat] = useState('length')
  const [val, setVal] = useState(1)
  const [from, setFrom] = useState(Object.keys(categories.length.units)[0])

  const cur = categories[cat]
  const units = cur.special ? cur.units : Object.keys(cur.units)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {Object.entries(categories).map(([id, c]) => (
          <button key={id} onClick={() => { setCat(id); setVal(1); setFrom(c.special ? c.units[0] : Object.keys(c.units)[0]) }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${cat===id ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <input type="number" value={val} onChange={e=>setVal(e.target.value)}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500 text-lg" />
        <select value={from} onChange={e=>setFrom(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-white outline-none focus:border-purple-500">
          {units.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {units.filter(u => u !== from).map(u => {
          const result = cur.special
            ? convertTemp(val, from, u)
            : (val / cur.units[from] * cur.units[u]).toFixed(6).replace(/\.?0+$/, '')
          return (
            <div key={u} className="bg-gray-800/60 border border-gray-700/40 rounded-xl p-3">
              <div className="text-gray-500 text-xs mb-1">{u}</div>
              <div className="text-white font-bold text-lg">{result}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
