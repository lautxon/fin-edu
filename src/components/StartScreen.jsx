import { PixelCoin, PixelCharacter, PixelTrophy } from '../pixelArt.jsx'
import { TrendingUp, Award, Target } from 'lucide-react'

const StartScreen = ({ onStart, highScore }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background coins */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-20 coin-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            <PixelCoin className="w-8 h-8 md:w-12 md:h-12" />
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {/* Title */}
        <div className="mb-8 animate-pixel-bounce">
          <div className="inline-block relative">
            <PixelCoin className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 coin-float" />
            <h1 className="text-pixel-xl md:text-2xl lg:text-3xl text-pixel-green-400 leading-loose">
              FIN EDU
            </h1>
            <p className="text-pixel text-pixel-green-300 mt-4">
              JUEGO DE EDUCACION FINANCIERA
            </p>
          </div>
        </div>

        {/* Character */}
        <div className="mb-8">
          <PixelCharacter className="w-32 h-32 mx-auto" emotion="happy" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="card-pixel">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-pixel-green-400" />
              <span className="text-pixel text-pixel-green-300">META</span>
            </div>
            <p className="text-pixel-lg text-white">$5,000,000</p>
          </div>
          <div className="card-pixel">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award className="w-5 h-5 text-pixel-gold-400" />
              <span className="text-pixel text-pixel-gold-300">RECORD</span>
            </div>
            <p className="text-pixel-lg text-white">${highScore.toLocaleString()}</p>
          </div>
        </div>

        {/* Instructions */}
        <div className="card-pixel mb-8 text-left">
          <h3 className="text-pixel text-pixel-green-400 mb-4 text-center">
            COMO JUGAR
          </h3>
          <ul className="text-pixel text-xs md:text-sm space-y-2 text-pixel-green-200">
            <li className="flex items-start gap-2">
              <span className="text-pixel-green-400">▶</span>
              <span>Toma decisiones financieras inteligentes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pixel-green-400">▶</span>
              <span>Aumenta tu fortuna hasta llegar a $5M</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pixel-green-400">▶</span>
              <span>¡Evita las decisiones catastroficas!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pixel-green-400">▶</span>
              <span>Aprende conceptos financieros reales</span>
            </li>
          </ul>
        </div>

        {/* Start Button */}
        <button onClick={onStart} className="btn-pixel-gold text-lg px-12 py-6 animate-pixel-pulse">
          JUGAR
        </button>

        {/* Footer */}
        <p className="text-pixel text-pixel-green-600 mt-8">
          v1.0 - HECHO CON PIXELS
        </p>
      </div>

      {/* Scanlines effect */}
      <div className="absolute inset-0 scanlines pointer-events-none"></div>
    </div>
  )
}

export default StartScreen
