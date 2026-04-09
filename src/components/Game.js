import React, { useContext, useEffect, useState } from "react";
import { GameContext } from "../context/GameData";

const Game = () => {
  const randomLetterGenerator = () => {
    return String.fromCharCode(65 + Math.floor(Math.random() * 26));
  };

  const { gameStarted, setScore, score, gameOver, setGameOver } = useContext(GameContext);
  const [currentLetter, setCurrentLetter] = useState(randomLetterGenerator());
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (gameStarted & !gameOver) {
        //Change Letter & Increase Score
        if (event.key.toUpperCase() === currentLetter) {
          console.log("right");
          setCurrentLetter(randomLetterGenerator());
          setScore(score + 1);
        } else {
          console.log("wrong");
          setGameOver(true); 
        }
        //Display Game Over
        console.log(score); 
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [gameStarted, currentLetter, gameOver]);
  return (
    <div
      className={`border-2 p-4 w-20 text-center font-inter font-semibold rounded-lg ${(gameStarted & !gameOver) ? "" : "hidden"}`}
    >
      {currentLetter}
    </div>
  );
};

export default Game;
