import { useState } from 'react'

const hslToHex = (h, s, l) => {
  s/=100; l/=100
  const a = s*Math.min(l,1-l)
  const f = n => { const k=(n+h/30)%12; const c=l-a*Math.max(-1,Math.min(k-3,9-k,1)); return Math.round(255*c).toString(16).padStart(2,'0') }
  return '#'+f(0)+f(8)+f(4)
}

export default function ColorPalette() {
  const [base, setBase] = useState('#7c3aed')
  const [palette, setPalette] = useState([])
  const [copied, setCopied] = useState('')

  const hexToHsl = (hex) => {
    let r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255
    const max=Math.max(r,g,b),min=Math.min(r,g,b); let h=0,s=0,l=(max+min)/2
    if(max!==min){const d=max-min;s=l>0.5?d/(2-max-min):d/(max+min);if(max===r)h=(g-b)/d+(g<b?6:0);else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h/=6}
    return [Math.round(h*360),Math.round(s*100),Math.round(l*100)]
  }

  const gen = (type) => {
    const [h,s,l] = hexToHsl(base)
    let colors = []
    if (type === 'mono') colors = [10,20,35,50,65,75,85,90].map(lv => hslToHex(h,s,lv))
    if (type === 'comp') colors = [0,30,60,120,180,210,240,300].map(dh => hslToHex((h+dh)%360,s,l))
    if (type === 'analog') colors = [-60,-30,-15,0,15,30,60,90].map(dh => hslToHex((h+dh+360)%360,s,l))
    if (type === 'triadic') colors = [0,1,2,3,4,5,6,7].map(i => hslToHex((h+i*45)%360,s,l))
    if (type === 'shades') colors = [0,10,20,30,40,50,60,70].map(dh => hslToHex((h+dh)%360,Math.max(20,s-dh/2),l))
    setPalette(colors)
  }

  const copy = (val) => { navigator.clipboard.writeText(val); setCopied(val); setTimeout(()=>setCopied(''),1500) }

  const types = [
    { id: 'mono', label: 'Монохром' },
    { id: 'comp', label: 'Дополнение' },
    { id: 'analog', label: 'Аналог' },
    { id: 'triadic', label: 'Триада' },
    { id: 'shades', label: 'Оттенки' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <label className="text-gray-400 text-sm mb-2 block">Базовый цвет</label>
        <div className="flex gap-3">
          <input type="color" value={base} onChange={e=>setBase(e.target.value)} className="w-14 h-11 rounded-xl border-0 cursor-pointer bg-transparent" />
          <input type="text" value={base} onChange={e=>setBase(e.target.value)} className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 text-white outline-none focus:border-purple-500 font-mono" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {types.map(t => (
          <button key={t.id} onClick={()=>gen(t.id)} className="px-4 py-2 bg-gray-800 hover:bg-purple-600 text-gray-300 hover:text-white rounded-xl text-sm transition-all">
            {t.label}
          </button>
        ))}
      </div>

      {palette.length > 0 && (
        <div className="space-y-3">
          <div className="flex gap-2 h-16 rounded-2xl overflow-hidden">
            {palette.map(c => <div key={c} className="flex-1 cursor-pointer hover:scale-105 transition-transform" style={{background:c}} onClick={()=>copy(c)} title={c} />)}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {palette.map(c => (
              <div key={c} onClick={()=>copy(c)} className="cursor-pointer bg-gray-800/60 rounded-xl p-2 flex items-center gap-2 hover:bg-gray-700/60 transition-all">
                <div className="w-6 h-6 rounded-lg flex-shrink-0" style={{background:c}} />
                <span className="text-xs font-mono text-gray-300">{copied===c ? '✅' : c}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
