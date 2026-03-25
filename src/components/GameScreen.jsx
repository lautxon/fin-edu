import { useState, useEffect } from 'react'
import { PixelCharacter, PixelCoin, PixelSkull, PixelTrophy } from '../pixelArt.jsx'
import { TrendingUp, DollarSign, BookOpen, ArrowLeft } from 'lucide-react'

const GameScreen = ({ scenario, wealth, onChoose, onQuit, level }) => {
  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)

  useEffect(() => {
    setSelectedOption(null)
    setShowResult(false)
    setIsCorrect(null)
  }, [scenario.id])

  const handleSelect = (option, index) => {
    if (showResult) return
    setSelectedOption(index)
    setShowResult(true)
    setIsCorrect(option.wealthChange >= 0 && !option.catastrophic)
    
    setTimeout(() => {
      onChoose(option)
    }, 6000)
  }

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const progress = Math.min((wealth / 5000000) * 100, 100)

  return (
    <div className="min-h-screen p-4 relative">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-10 coin-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            <PixelCoin className="w-6 h-6" />
          </div>
        ))}
      </div>

      <div className="relative z-10 mb-6">
        <div className="flex items-center justify-between gap-4">
          <button onClick={onQuit} className="btn-pixel-danger text-xs px-4 py-2">
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="card-pixel flex-1">
            <div className="flex items-center justify-center gap-2">
              <PixelCoin className="w-6 h-6 coin-float" />
              <span className="text-pixel text-pixel-green-300">FORTUNA:</span>
              <span className="text-pixel-lg text-pixel-gold-400">
                {formatMoney(wealth)}
              </span>
            </div>
          </div>

          <div className="card-pixel">
            <span className="text-pixel text-pixel-blue-300">NIVEL {level}</span>
          </div>
        </div>

        <div className="mt-4 card-pixel py-2">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-pixel-green-400" />
            <span className="text-pixel text-pixel-green-300">META: $5,000,000</span>
          </div>
          <div className="h-4 bg-pixel-darker border-2 border-pixel-green-600">
            <div
              className="h-full bg-gradient-to-r from-pixel-green-600 to-pixel-green-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-pixel text-pixel-green-600">0</span>
            <span className="text-pixel text-pixel-gold-400">{Math.round(progress)}%</span>
            <span className="text-pixel text-pixel-green-600">$5M</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="card-pixel mb-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-pixel-blue-400" />
            <span className="text-pixel text-pixel-blue-300 uppercase">
              {scenario.category}
            </span>
          </div>

          <h2 className="text-pixel-lg md:text-pixel-xl text-white mb-6 leading-loose">
            {scenario.question}
          </h2>

          <div className="flex justify-center mb-6">
            <PixelCharacter 
              className="w-20 h-20 md:w-24 md:h-24" 
              emotion={showResult ? (isCorrect ? "happy" : "sad") : "neutral"}
            />
          </div>

          <div className="space-y-4">
            {scenario.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(option, index)}
                disabled={showResult}
                className={`w-full p-4 text-left border-4 transition-all duration-100 font-pixel text-xs md:text-sm leading-relaxed
                  ${selectedOption === index
                    ? option.catastrophic
                      ? 'bg-pixel-red-600 border-pixel-red-800'
                      : option.wealthChange >= 0
                      ? 'bg-pixel-green-600 border-pixel-green-800'
                      : 'bg-pixel-blue-600 border-pixel-blue-800'
                    : 'bg-pixel-dark border-pixel-green-700 hover:border-pixel-green-500 hover:bg-pixel-darker'
                  }
                  ${showResult && selectedOption !== index ? 'opacity-50' : ''}
                  shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]
                `}
              >
                <span className="text-white">{option.text}</span>
              </button>
            ))}
          </div>
        </div>

        {showResult && selectedOption !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
            
            <div className={`relative z-10 card-pixel max-w-lg w-full text-center animate-pixel-bounce ${
              scenario.options[selectedOption].catastrophic
                ? 'border-pixel-red-600 bg-pixel-red-900/90'
                : isCorrect
                ? 'border-pixel-green-600 bg-pixel-green-900/90'
                : 'border-pixel-blue-600 bg-pixel-blue-900/90'
            }`}>
              <div className="flex justify-center mb-4">
                {scenario.options[selectedOption].catastrophic ? (
                  <PixelSkull className="w-16 h-16 animate-pulse" />
                ) : isCorrect ? (
                  <PixelTrophy className="w-16 h-16 coin-float" />
                ) : (
                  <PixelCoin className="w-16 h-16 coin-float" />
                )}
              </div>
              <p className="text-pixel-lg text-white mb-4 leading-loose">
                {scenario.options[selectedOption].consequence}
              </p>
              <p className="text-pixel text-pixel-green-300 mb-4 leading-relaxed">
                {scenario.options[selectedOption].lesson}
              </p>
              {!scenario.options[selectedOption].catastrophic && (
                <p className={`text-pixel-xl font-bold ${
                  scenario.options[selectedOption].wealthChange >= 0
                    ? 'text-pixel-green-400'
                    : 'text-pixel-red-400'
                }`}>
                  {scenario.options[selectedOption].wealthChange >= 0 ? '+' : ''}
                  ${scenario.options[selectedOption].wealthChange.toLocaleString()}
                </p>
              )}
              
              <div className="mt-6 flex justify-center items-center gap-2 text-pixel text-pixel-green-400">
                <span>Siguiente escenario en</span>
                <span className="animate-pixel-pulse">...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute inset-0 scanlines pointer-events-none"></div>
    </div>
  )
}

export default GameScreen
