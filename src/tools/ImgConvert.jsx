import { useState, useRef } from 'react'

export default function ImgConvert() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [format, setFormat] = useState('image/jpeg')
  const [quality, setQuality] = useState(90)
  const [result, setResult] = useState(null)
  const inputRef = useRef()

  const handleFile = (f) => {
    if (!f || !f.type.startsWith('image/')) return
    setFile(f)
    setResult(null)
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }

  const convert = () => {
    if (!preview) return
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      if (format === 'image/png') ctx.fillStyle = 'transparent'
      else { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height) }
      ctx.drawImage(img, 0, 0)
      const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'gif'
      const url = canvas.toDataURL(format, quality/100)
      setResult({ url, ext, size: Math.round(url.length * 0.75 / 1024) })
    }
    img.src = preview
  }

  const formats = [
    { label: 'JPEG', value: 'image/jpeg' },
    { label: 'PNG', value: 'image/png' },
    { label: 'WebP', value: 'image/webp' },
  ]

  return (
    <div className="space-y-6">
      {/* Drop zone */}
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
            <div className="text-4xl mb-3">🖼️</div>
            <p className="text-gray-400">Перетащи файл или нажми для выбора</p>
            <p className="text-gray-600 text-sm mt-1">PNG, JPG, WebP, GIF</p>
          </>
        )}
      </div>

      {/* Settings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Формат вывода</label>
          <div className="flex gap-2">
            {formats.map(f => (
              <button
                key={f.value}
                onClick={() => setFormat(f.value)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${format === f.value ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
              >{f.label}</button>
            ))}
          </div>
        </div>
        {format !== 'image/png' && (
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Качество: {quality}%</label>
            <input type="range" min="10" max="100" value={quality} onChange={e => setQuality(+e.target.value)}
              className="w-full accent-purple-500" />
          </div>
        )}
      </div>

      <button
        onClick={convert}
        disabled={!file}
        className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold rounded-2xl transition-all"
      >
        Конвертировать
      </button>

      {result && (
        <div className="bg-gray-800/60 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-green-400 font-semibold">✅ Готово!</p>
            <p className="text-gray-400 text-sm">Размер: ~{result.size} KB</p>
          </div>
          <a
            href={result.url}
            download={`converted.${result.ext}`}
            className="px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all"
          >
            ⬇️ Скачать
          </a>
        </div>
      )}
    </div>
  )
}
