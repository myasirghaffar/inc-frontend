import React , { useState } from 'react'
import StartGameOne from './StartGameOne'
import StartGameTwo from './StartGameTwo'

const GameMain = () => {
    const [gameStarted, setGameStarted] = useState(false)
  return (
    <div>
        {gameStarted ? <StartGameTwo /> : <StartGameOne setGameStarted={setGameStarted} />}

    </div>
  )
}

export default GameMain