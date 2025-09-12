import Navbar from "./Components/Navbar";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Homepage from "./Pages/Homepage";
import Sidebar from "./Components/Sidebar";
import Section from "./Pages/Section";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
function App() {
  return (
    <>
      <Routes>
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/user-login" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/abc" element={<Section />} />
        </Route>
      </Routes>
    </>
  );
}
export default App;
