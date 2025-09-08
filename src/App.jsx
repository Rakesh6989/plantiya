import Navbar from "./Components/Navbar";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Homepage from "./Pages/Homepage";
import Sidebar from "./Components/Sidebar";
import Section from "./Pages/Section";
import Login from "./Pages/Login";
function App() {
  return (
    <>
      <Navbar />
      <div className="flex flex-col lg:flex-row container mx-auto">
        {/* <Sidebar /> */}
        <div className="flex-1 mt-[4.5rem]">
          <Routes>
            <Route path="/" element={<Login />} />
            {/* <Route path="/home" element={<Homepage />} />
            <Route path="/abc" element={<Section />} /> */}
          </Routes>
        </div>
      </div>
    </>
  );
}
export default App;
