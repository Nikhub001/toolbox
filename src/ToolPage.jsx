import { useParams, Link } from 'react-router-dom'
import { tools } from './data/tools'
import ImgConvert from './tools/ImgConvert'
import ImgCompress from './tools/ImgCompress'
import ImgResize from './tools/ImgResize'
import Password from './tools/Password'
import WordCount from './tools/WordCount'
import JsonFormat from './tools/JsonFormat'
import TextCase from './tools/TextCase'
import Percent from './tools/Percent'
import Loan from './tools/Loan'
import Currency from './tools/Currency'
import ColorPalette from './tools/ColorPalette'
import HexRgb from './tools/HexRgb'
import Gradient from './tools/Gradient'
import Units from './tools/Units'
import Base64 from './tools/Base64'
import UrlEncode from './tools/UrlEncode'

const components = {
  'img-convert': ImgConvert,
  'img-compress': ImgCompress,
  'img-resize': ImgResize,
  'password': Password,
  'wordcount': WordCount,
  'json-format': JsonFormat,
  'text-case': TextCase,
  'percent': Percent,
  'loan': Loan,
  'currency': Currency,
  'color-palette': ColorPalette,
  'hex-rgb': HexRgb,
  'gradient': Gradient,
  'units': Units,
  'base64': Base64,
  'url-encode': UrlEncode,
}

export default function ToolPage() {
  const { id } = useParams()
  const tool = tools.find(t => t.id === id)
  const Component = components[id]

  if (!tool || !Component) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
      <div className="text-center">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-gray-400">Инструмент не найден</p>
        <Link to="/" className="mt-4 inline-block text-purple-400 hover:text-purple-300">← Назад</Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #0f0a1e 0%, #030712 50%, #0a0f1e 100%)'}}>
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed top-20 -right-20 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm mb-8 transition-colors">
          ← Все инструменты
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="text-5xl">{tool.icon}</div>
          <div>
            <h1 className="text-2xl font-black text-white">{tool.title}</h1>
            <p className="text-gray-400 mt-1">{tool.desc}</p>
          </div>
        </div>

        <div className="bg-gray-900/60 border border-gray-800/60 rounded-3xl p-6">
          <Component />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {tool.tags.map(t => (
            <span key={t} className="text-xs px-3 py-1 bg-gray-800/60 text-gray-500 rounded-full">#{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
