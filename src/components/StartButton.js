import React, { useContext } from "react";
import { GameContext } from "../context/GameData";

const StartButton = ({ text }) => {
  const { gameStarted, setGameStarted } = useContext(GameContext);
  return (
    <div
      onClick={() => {
        setGameStarted(!gameStarted);
      }}
      className={`w-40 h-15 border rounded-2xl flex justify-center items-center bg-red-500 text-lg text-white font-semibold hover:shadow-lg hover:shadow-red-500 active:bg-green-400 active:shadow-green-500 tracking-wider ${gameStarted ? "hidden" : ""}`}
    >
      {text}
    </div>
  );
};

export default StartButton;
