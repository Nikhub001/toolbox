import { useState, useRef } from 'react'

export default function ImgResize() {
  const [preview, setPreview] = useState(null)
  const [origW, setOrigW] = useState(0)
  const [origH, setOrigH] = useState(0)
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [lock, setLock] = useState(true)
  const [result, setResult] = useState(null)
  const inputRef = useRef()

  const handleFile = (f) => {
    if (!f) return
    const reader = new FileReader()
    reader.onload = e => {
      const img = new Image()
      img.onload = () => { setOrigW(img.width); setOrigH(img.height); setWidth(img.width); setHeight(img.height) }
      img.src = e.target.result
      setPreview(e.target.result)
      setResult(null)
    }
    reader.readAsDataURL(f)
  }

  const handleW = v => {
    setWidth(v)
    if (lock && origW) setHeight(Math.round(v * origH / origW))
  }
  const handleH = v => {
    setHeight(v)
    if (lock && origH) setWidth(Math.round(v * origW / origH))
  }

  const resize = () => {
    if (!preview) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = +width
      canvas.height = +height
      canvas.getContext('2d').drawImage(img, 0, 0, +width, +height)
      setResult(canvas.toDataURL('image/png'))
    }
    img.src = preview
  }

  return (
    <div className="space-y-6">
      <div onClick={() => inputRef.current.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();handleFile(e.dataTransfer.files[0])}}
        className="border-2 border-dashed border-gray-700 hover:border-purple-500/60 rounded-2xl p-10 text-center cursor-pointer transition-all">
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e=>handleFile(e.target.files[0])} />
        {preview ? <img src={preview} className="max-h-40 mx-auto rounded-xl object-contain" /> : (
          <><div className="text-4xl mb-3">📐</div><p className="text-gray-400">Загрузи изображение</p></>
        )}
      </div>
      {origW > 0 && (
        <div className="space-y-4">
          <div className="text-gray-500 text-sm text-center">Оригинал: {origW} × {origH} px</div>
          <div className="flex items-center gap-3">
            <div className="flex-1"><label className="text-gray-400 text-sm mb-1 block">Ширина</label>
              <input type="number" value={width} onChange={e=>handleW(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500" /></div>
            <button onClick={()=>setLock(!lock)} className={`mt-6 text-xl ${lock ? 'text-purple-400' : 'text-gray-500'}`}>{lock ? '🔒' : '🔓'}</button>
            <div className="flex-1"><label className="text-gray-400 text-sm mb-1 block">Высота</label>
              <input type="number" value={height} onChange={e=>handleH(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500" /></div>
          </div>
          <button onClick={resize} className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all">Изменить размер</button>
        </div>
      )}
      {result && (
        <div className="bg-gray-800/60 rounded-2xl p-4 flex items-center justify-between">
          <p className="text-green-400 font-semibold">✅ Готово! {width} × {height} px</p>
          <a href={result} download="resized.png" className="px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all">⬇️ Скачать</a>
        </div>
      )}
    </div>
  )
}
