import React, { useContext } from "react";
import { GameContext } from "../context/GameData";
import StartButton from "./StartButton";

const GameOver = () => {
  const { gameStarted, gameOver, setGameOver, setScore } = useContext(GameContext);
  return (
    <div className={`flex flex-col items-center justify-center gap-7 ${gameStarted & gameOver ? "" : "hidden"}`}>
      <h1 className="font-inter text-5xl font-semibold text-red-600">
        Game Over
      </h1>
      <div
        onClick={() => {
          setGameOver(!gameOver);
          setScore(0); 
        }}
        className={`w-40 h-15 border rounded-2xl flex justify-center items-center bg-red-500 text-lg text-white font-semibold hover:shadow-lg hover:shadow-red-500 active:bg-green-400 active:shadow-green-500 tracking-wider`}
      >
        Restart
      </div>
    </div>
  );
};

export default GameOver;
