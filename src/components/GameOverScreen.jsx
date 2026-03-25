import { PixelCoin, PixelCharacter, PixelTrophy, PixelSkull } from '../pixelArt.jsx'
import { Award, TrendingUp, RotateCcw, Home } from 'lucide-react'

const GameOverScreen = ({ wealth, highScore, isVictory, onRestart, onHome }) => {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const isNewRecord = wealth > highScore && wealth > 0

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-20 coin-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            <PixelCoin className="w-8 h-8" />
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {/* Victory or Game Over */}
        {isVictory ? (
          <>
            {/* Victory */}
            <div className="mb-8 animate-pixel-bounce">
              <PixelTrophy className="w-32 h-32 mx-auto coin-float" />
            </div>
            <h1 className="text-pixel-xl md:text-2xl text-pixel-gold-400 mb-4 animate-pixel-pulse">
              ¡FELICIDADES!
            </h1>
            <p className="text-pixel text-pixel-green-300 mb-8">
              ¡ALCANZASTE LA INDEPENDENCIA FINANCIERA!
            </p>
          </>
        ) : (
          <>
            {/* Game Over */}
            <div className="mb-8">
              <PixelSkull className="w-32 h-32 mx-auto animate-pulse" />
            </div>
            <h1 className="text-pixel-xl md:text-2xl text-pixel-red-400 mb-4">
              GAME OVER
            </h1>
            <p className="text-pixel text-pixel-red-300 mb-8">
              DECISION CATASTROFICA
            </p>
          </>
        )}

        {/* Character */}
        <div className="mb-8">
          <PixelCharacter 
            className="w-32 h-32 mx-auto" 
            emotion={isVictory ? "happy" : "sad"}
          />
        </div>

        {/* Final Wealth */}
        <div className="card-pixel mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <PixelCoin className="w-8 h-8 coin-float" />
            <span className="text-pixel text-pixel-green-300">FORTUNA FINAL:</span>
          </div>
          <p className="text-2xl md:text-3xl text-pixel-gold-400 font-pixel">
            {formatMoney(wealth)}
          </p>
        </div>

        {/* High Score */}
        <div className="card-pixel mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Award className="w-5 h-5 text-pixel-gold-400" />
            <span className="text-pixel text-pixel-gold-300">MEJOR RECORD:</span>
          </div>
          <p className="text-pixel-lg text-white">
            {formatMoney(highScore)}
          </p>
          {isNewRecord && wealth > 0 && (
            <p className="text-pixel text-pixel-green-400 mt-2 animate-pixel-pulse">
              ¡NUEVO RECORD!
            </p>
          )}
        </div>

        {/* Stats */}
        {isVictory && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="card-pixel">
              <TrendingUp className="w-6 h-6 text-pixel-green-400 mx-auto mb-2" />
              <p className="text-pixel text-pixel-green-300">META ALCANZADA</p>
            </div>
            <div className="card-pixel">
              <PixelCoin className="w-6 h-6 text-pixel-gold-400 mx-auto mb-2" />
              <p className="text-pixel text-pixel-gold-300">¡LIBERTAD!</p>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onRestart} className="btn-pixel-gold">
            <RotateCcw className="w-5 h-5" />
            JUGAR DE NUEVO
          </button>
          <button onClick={onHome} className="btn-pixel">
            <Home className="w-5 h-5" />
            VOLVER AL INICIO
          </button>
        </div>

        {/* Lesson */}
        <div className="mt-8 card-pixel">
          <p className="text-pixel text-pixel-green-300">
            {isVictory
              ? '"La educacion financiera es el activo mas importante."'
              : '"Cada error es una leccion. ¡Volvelo intentar!"'}
          </p>
        </div>
      </div>

      {/* Scanlines */}
      <div className="absolute inset-0 scanlines pointer-events-none"></div>
    </div>
  )
}

export default GameOverScreen
