import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Homepage from "./Pages/Homepage";
import Section from "./Pages/Section";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
import UploadProducts from "./Pages/UploadProducts";
import DeleteProducts from "./Pages/DeleteProducts";
import UpdateProducts from "./Pages/UpdateProducts";
function App() {
  return (
    <>
      <Routes>
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/user-login" element={<Login />} />
        <Route path="/upload-products" element={<UploadProducts />} />
        <Route path="/delete-products" element={<DeleteProducts />} />
        <Route path="/update-products" element={<UpdateProducts />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/abc" element={<Section />} />
        </Route>
      </Routes>
    </>
  );
}
export default App;
