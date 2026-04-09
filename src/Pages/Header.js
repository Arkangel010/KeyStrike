import React, { useContext } from "react";
import Logo from "../components/Logo";
import { SectionContext } from "../context/SectionData";

const Header = () => {
  const { curSection, setCurSection } = useContext(SectionContext);
  
  return (
    <div className="w-full h-21 bg-[#FFFFFF] shadow-lg flex justify-between items-center md:pl-14 md:pr-14 pl-4 pr-4">
      <Logo />
      <div className=" h-full w-80 flex items-center">
        <ul className="cursor-pointer gap-3 justify-around items-center w-full font-inter font-semibold hidden md:flex">
          <li
            className={`hover:text-gray-500 active:text-black ${curSection === "HO" ? "text-gray-500" : ""}`}
            onClick={() => {setCurSection("HO")}}
          >
            Home
          </li>
          <li
            className={`hover:text-gray-500 active:text-black ${curSection === "HTP" ? "text-gray-500" : ""}`}
            onClick={() => {setCurSection("HTP")}}
          >
            How To Play
          </li>
          <li
            className={`hover:text-gray-500 active:text-black ${curSection === "AU" ? "text-gray-500" : ""}`}
             onClick={() => {setCurSection("AU")}}
          >
            About Us
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
