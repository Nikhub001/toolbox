import { useState, useRef } from 'react'

export default function ImgCompress() {
  const [original, setOriginal] = useState(null)
  const [preview, setPreview] = useState(null)
  const [quality, setQuality] = useState(70)
  const [result, setResult] = useState(null)
  const inputRef = useRef()

  const handleFile = (f) => {
    if (!f || !f.type.startsWith('image/')) return
    setOriginal(f)
    setResult(null)
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }

  const compress = () => {
    if (!preview) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0,0,canvas.width,canvas.height)
      ctx.drawImage(img, 0, 0)
      const url = canvas.toDataURL('image/jpeg', quality/100)
      const compressedSize = Math.round(url.length * 0.75 / 1024)
      const originalSize = Math.round(original.size / 1024)
      const saved = Math.round((1 - compressedSize/originalSize) * 100)
      setResult({ url, compressedSize, originalSize, saved: Math.max(0, saved) })
    }
    img.src = preview
  }

  return (
    <div className="space-y-6">
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]) }}
        className="border-2 border-dashed border-gray-700 hover:border-purple-500/60 rounded-2xl p-10 text-center cursor-pointer transition-all"
      >
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files[0])} />
        {preview ? (
          <img src={preview} className="max-h-40 mx-auto rounded-xl object-contain" />
        ) : (
          <>
            <div className="text-4xl mb-3">🗜️</div>
            <p className="text-gray-400">Перетащи фото или нажми для выбора</p>
          </>
        )}
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-2 block">Качество: {quality}% {quality < 50 ? '(максимальное сжатие)' : quality < 75 ? '(баланс)' : '(высокое качество)'}</label>
        <input type="range" min="10" max="95" value={quality} onChange={e => setQuality(+e.target.value)} className="w-full accent-purple-500" />
      </div>

      <button onClick={compress} disabled={!original} className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold rounded-2xl transition-all">
        Сжать изображение
      </button>

      {result && (
        <div className="bg-gray-800/60 rounded-2xl p-5 space-y-3">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div><div className="text-gray-400 text-xs mb-1">Оригинал</div><div className="text-white font-bold">{result.originalSize} KB</div></div>
            <div><div className="text-gray-400 text-xs mb-1">Сжато</div><div className="text-green-400 font-bold">{result.compressedSize} KB</div></div>
            <div><div className="text-gray-400 text-xs mb-1">Экономия</div><div className="text-purple-400 font-bold">{result.saved}%</div></div>
          </div>
          <a href={result.url} download="compressed.jpg" className="block w-full text-center py-2.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all">
            ⬇️ Скачать сжатое
          </a>
        </div>
      )}
    </div>
  )
}
