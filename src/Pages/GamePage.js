import React, { useState } from "react";
import Game from "../components/Game";
import ScoreCard from "../components/ScoreCard";
import StartButton from "../components/StartButton";
import GameData from "../context/GameData";
import GameOver from "../components/GameOver";
const GamePage = () => {
  return (
    <GameData>
      <div className="w-200 h-150 flex flex-col bg-[#FFFFFF] rounded-2xl p-4 gap-2 shadow-2xl ">
        <div className="w-full h-120 bg-[#EDEDF0] rounded-2xl flex justify-center items-center">
          <StartButton text={"Start"} />
          <Game />
          <GameOver />
        </div>
        <div className="flex flex-row justify-between gap-3 items-center">
          <ScoreCard />

          <div className="hidden md:flex gap-3 items-center md:flex-row">
            <div className="select-none active:text-[40px] active:border-[#FFFFFF] active:border-8 h-30 w-30 rounded-[80px] bg-amber-400 flex items-center justify-center font-inter text-[50px]">
              ▲
            </div>

            <div className="select-none active:text-[40px] active:border-[#FFFFFF] active:border-8 h-30 w-30 rounded-[80px] bg-amber-400 flex items-center justify-center font-inter text-[50px] ">
              ▼
            </div>
          </div>
        </div>
      </div>
    </GameData>
  );
};

export default GamePage;
