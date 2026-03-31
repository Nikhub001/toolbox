import { useState } from 'react'

export default function Gradient() {
  const [color1, setColor1] = useState('#7c3aed')
  const [color2, setColor2] = useState('#ec4899')
  const [color3, setColor3] = useState('')
  const [angle, setAngle] = useState(135)
  const [type, setType] = useState('linear')
  const [copied, setCopied] = useState(false)

  const colors = [color1, color2, color3].filter(Boolean)
  const gradientStr = type === 'linear'
    ? `linear-gradient(${angle}deg, ${colors.join(', ')})`
    : `radial-gradient(circle, ${colors.join(', ')})`

  const css = `background: ${gradientStr};`

  const copy = () => { navigator.clipboard.writeText(css); setCopied(true); setTimeout(()=>setCopied(false),2000) }

  return (
    <div className="space-y-6">
      {/* Preview */}
      <div className="rounded-2xl h-32 transition-all" style={{background: gradientStr}} />

      {/* Type */}
      <div className="flex gap-2">
        {['linear','radial'].map(t => (
          <button key={t} onClick={()=>setType(t)} className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${type===t ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            {t === 'linear' ? 'Линейный' : 'Радиальный'}
          </button>
        ))}
      </div>

      {/* Colors */}
      <div className="space-y-3">
        {[['Цвет 1', color1, setColor1], ['Цвет 2', color2, setColor2]].map(([label, val, setter]) => (
          <div key={label} className="flex items-center gap-3">
            <label className="text-gray-400 text-sm w-16">{label}</label>
            <input type="color" value={val} onChange={e=>setter(e.target.value)} className="w-10 h-9 rounded-lg border-0 cursor-pointer bg-transparent" />
            <input type="text" value={val} onChange={e=>setter(e.target.value)} className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-white outline-none focus:border-purple-500 font-mono text-sm" />
          </div>
        ))}
        <div className="flex items-center gap-3">
          <label className="text-gray-400 text-sm w-16">Цвет 3</label>
          <input type="color" value={color3 || '#000000'} onChange={e=>setColor3(e.target.value)} className="w-10 h-9 rounded-lg border-0 cursor-pointer bg-transparent" />
          <input type="text" value={color3} onChange={e=>setColor3(e.target.value)} placeholder="Необязательно" className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-white placeholder-gray-600 outline-none focus:border-purple-500 font-mono text-sm" />
          {color3 && <button onClick={()=>setColor3('')} className="text-gray-500 hover:text-white text-xl">×</button>}
        </div>
      </div>

      {/* Angle */}
      {type === 'linear' && (
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Угол: {angle}°</label>
          <input type="range" min="0" max="360" value={angle} onChange={e=>setAngle(+e.target.value)} className="w-full accent-purple-500" />
          <div className="flex justify-between mt-1">
            {[0,45,90,135,180,225,270,315].map(a => (
              <button key={a} onClick={()=>setAngle(a)} className={`text-xs px-1.5 py-0.5 rounded ${angle===a ? 'text-purple-400' : 'text-gray-600 hover:text-gray-400'}`}>{a}°</button>
            ))}
          </div>
        </div>
      )}

      {/* CSS output */}
      <div className="bg-gray-900/60 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm">CSS код</span>
          <button onClick={copy} className="text-sm text-purple-400 hover:text-purple-300">{copied ? '✅ Скопировано' : '📋 Копировать'}</button>
        </div>
        <code className="text-green-400 font-mono text-sm break-all">{css}</code>
      </div>
    </div>
  )
}
