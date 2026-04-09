import "./output.css";
import Body from "./Pages/Body";
import Header from "./Pages/Header";
import Footer from "./Pages/Footer";
import SectionData from "./context/SectionData";

function App() {
  return (
    <div className="bg-[#EDEDF0] h-screen w-screen flex flex-col">
      <SectionData>
      <Header />
      <div className="w-full flex-l h-full overflow-y-auto flex flex-col justify-between">
        
          <Body />
          <Footer />{" "}
      </div>
        </SectionData>

    </div>
  );
}

export default App;
