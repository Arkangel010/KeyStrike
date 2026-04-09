import React, { useContext, useEffect } from 'react'
import { GameContext } from '../context/GameData'

const ScoreCard = () => {
  const {score} = useContext(GameContext); 
  return (
    <div className='pl-5 font-inter font-bold text-xl mt-5 md:mt-0'>Score <span className='text-green-600 p-3 rounded-md bg-[#EDEDF0]'>{score}</span></div>
  )
}

export default ScoreCard