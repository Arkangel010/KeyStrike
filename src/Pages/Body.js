import React, { useContext } from "react";
import GamePage from "./GamePage";
import { SectionContext } from "../context/SectionData";
import HowToPlay from "./HowToPlay";
import AboutUs from "./AboutUs";

const Body = () => {
  const {curSection} = useContext(SectionContext); 
  return (
    <div className="w-full flex justify-center mt-10 pl-5 pr-5">
      {curSection === "HO" && <GamePage />}
      {curSection === "HTP" && <HowToPlay />}
      {curSection === "AU" && <AboutUs />}
    </div>
  );
};

export default Body;
