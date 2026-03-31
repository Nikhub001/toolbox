import { useState } from 'react'

export default function HexRgb() {
  const [hex, setHex] = useState('#7c3aed')
  const [r, setR] = useState(124)
  const [g, setG] = useState(58)
  const [b, setB] = useState(237)
  const [copied, setCopied] = useState('')

  const hexToRgb = (h) => {
    const clean = h.replace('#','')
    if (clean.length !== 6 && clean.length !== 3) return null
    const full = clean.length === 3 ? clean.split('').map(c=>c+c).join('') : clean
    return [parseInt(full.slice(0,2),16), parseInt(full.slice(2,4),16), parseInt(full.slice(4,6),16)]
  }

  const rgbToHex = (rv, gv, bv) => '#' + [rv,gv,bv].map(v=>Math.max(0,Math.min(255,+v)).toString(16).padStart(2,'0')).join('')

  const rgbToHsl = (rv, gv, bv) => {
    rv/=255; gv/=255; bv/=255
    const max = Math.max(rv,gv,bv), min = Math.min(rv,gv,bv)
    let h=0,s=0, l=(max+min)/2
    if (max !== min) {
      const d = max-min; s = l>0.5 ? d/(2-max-min) : d/(max+min)
      if(max===rv) h=(gv-bv)/d+(gv<bv?6:0)
      else if(max===gv) h=(bv-rv)/d+2
      else h=(rv-gv)/d+4
      h/=6
    }
    return [Math.round(h*360), Math.round(s*100), Math.round(l*100)]
  }

  const fromHex = (v) => {
    setHex(v)
    const rgb = hexToRgb(v)
    if (rgb) { setR(rgb[0]); setG(rgb[1]); setB(rgb[2]) }
  }

  const fromRgb = (rv, gv, bv) => {
    setR(rv); setG(gv); setB(bv)
    setHex(rgbToHex(rv, gv, bv))
  }

  const hsl = rgbToHsl(r, g, b)
  const copy = (val, id) => { navigator.clipboard.writeText(val); setCopied(id); setTimeout(()=>setCopied(''),1500) }

  const formats = [
    { id: 'hex', label: 'HEX', value: hex },
    { id: 'rgb', label: 'RGB', value: `rgb(${r}, ${g}, ${b})` },
    { id: 'hsl', label: 'HSL', value: `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)` },
    { id: 'rgba', label: 'RGBA', value: `rgba(${r}, ${g}, ${b}, 1)` },
  ]

  return (
    <div className="space-y-6">
      {/* Color preview */}
      <div className="rounded-2xl h-24 transition-all" style={{background: hex}} />

      {/* HEX input */}
      <div>
        <label className="text-gray-400 text-sm mb-1 block">HEX</label>
        <div className="flex gap-3">
          <input type="color" value={hex} onChange={e=>fromHex(e.target.value)} className="w-14 h-11 rounded-xl border-0 cursor-pointer bg-transparent" />
          <input type="text" value={hex} onChange={e=>fromHex(e.target.value)} placeholder="#7c3aed"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500 font-mono" />
        </div>
      </div>

      {/* RGB sliders */}
      <div className="space-y-3">
        {[['R', r, setR, 'bg-red-500'], ['G', g, setG, 'bg-green-500'], ['B', b, setB, 'bg-blue-500']].map(([label, val, setter, color]) => (
          <div key={label} className="flex items-center gap-3">
            <span className="text-gray-400 w-4 text-sm">{label}</span>
            <input type="range" min="0" max="255" value={val} onChange={e => fromRgb(label==='R'?+e.target.value:r, label==='G'?+e.target.value:g, label==='B'?+e.target.value:b)}
              className="flex-1 accent-purple-500" />
            <span className="text-white w-8 text-sm text-right">{val}</span>
          </div>
        ))}
      </div>

      {/* Formats */}
      <div className="grid grid-cols-2 gap-3">
        {formats.map(f => (
          <div key={f.id} className="bg-gray-800/60 border border-gray-700/40 rounded-xl p-3 flex items-center justify-between">
            <div><div className="text-gray-500 text-xs">{f.label}</div><div className="text-white font-mono text-sm">{f.value}</div></div>
            <button onClick={()=>copy(f.value,f.id)} className="text-purple-400 hover:text-purple-300">{copied===f.id ? '✅' : '📋'}</button>
          </div>
        ))}
      </div>
    </div>
  )
}
