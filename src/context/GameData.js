import React, { useState } from "react";
import { createContext } from "react";

export const GameContext = createContext();

const GameData = ({ children }) => {
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

   
  return (
    <GameContext.Provider value={{ gameStarted, setGameStarted, score, setScore, gameOver, setGameOver }}>
      {children}
    </GameContext.Provider>
  );
};

export default GameData;
