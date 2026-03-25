import { useState, useEffect } from 'react'
import { gameScenarios, startingWealth, wealthGoal } from './gameData'
import StartScreen from './components/StartScreen'
import GameScreen from './components/GameScreen'
import GameOverScreen from './components/GameOverScreen'
import { PixelCoin } from './pixelArt'

function App() {
  const [gameState, setGameState] = useState('start') // start, playing, gameover
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0)
  const [wealth, setWealth] = useState(startingWealth)
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('finEduHighScore')
    return saved ? parseInt(saved, 10) : 0
  })
  const [isVictory, setIsVictory] = useState(false)
  const [shuffledScenarios, setShuffledScenarios] = useState([])

  // Shuffle scenarios on game start
  const startGame = () => {
    const shuffled = [...gameScenarios].sort(() => Math.random() - 0.5)
    setShuffledScenarios(shuffled)
    setCurrentScenarioIndex(0)
    setWealth(startingWealth)
    setGameState('playing')
    setIsVictory(false)
  }

  // Handle choice
  const handleChoose = (option) => {
    if (option.catastrophic) {
      // Game over - catastrophic decision
      setGameState('gameover')
      setIsVictory(false)
      return
    }

    const newWealth = wealth + option.wealthChange
    setWealth(Math.max(0, newWealth))

    // Check victory
    if (newWealth >= wealthGoal) {
      setIsVictory(true)
      setGameState('gameover')
      if (newWealth > highScore) {
        setHighScore(newWealth)
        localStorage.setItem('finEduHighScore', newWealth.toString())
      }
      return
    }

    // Next scenario
    const nextIndex = currentScenarioIndex + 1
    if (nextIndex >= shuffledScenarios.length) {
      // No more scenarios, check if won
      if (newWealth >= wealthGoal) {
        setIsVictory(true)
      }
      setGameState('gameover')
      if (newWealth > highScore) {
        setHighScore(newWealth)
        localStorage.setItem('finEduHighScore', newWealth.toString())
      }
    } else {
      setCurrentScenarioIndex(nextIndex)
    }
  }

  // Quit to start
  const handleQuit = () => {
    setGameState('start')
  }

  // Handle high score update on game over
  useEffect(() => {
    if (gameState === 'gameover' && wealth > highScore) {
      setHighScore(wealth)
      localStorage.setItem('finEduHighScore', wealth.toString())
    }
  }, [gameState, wealth, highScore])

  return (
    <div className="bg-pixel-darker min-h-screen">
      {gameState === 'start' && (
        <StartScreen onStart={startGame} highScore={highScore} />
      )}

      {gameState === 'playing' && shuffledScenarios[currentScenarioIndex] && (
        <GameScreen
          scenario={shuffledScenarios[currentScenarioIndex]}
          wealth={wealth}
          onChoose={handleChoose}
          onQuit={handleQuit}
          level={currentScenarioIndex + 1}
        />
      )}

      {gameState === 'gameover' && (
        <GameOverScreen
          wealth={wealth}
          highScore={highScore}
          isVictory={isVictory}
          onRestart={startGame}
          onHome={handleQuit}
        />
      )}
    </div>
  )
}

export default App
