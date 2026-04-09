import React, { useState } from "react";
import { createContext } from "react";

export const SectionContext = createContext();

const SectionData = ({ children }) => {
  const [curSection, setCurSection] = useState("HO"); 
  return (
    <SectionContext.Provider value={{ curSection, setCurSection }}>
      {children}
    </SectionContext.Provider>
  );
};

export default SectionData;
