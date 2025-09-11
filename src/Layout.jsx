import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />

      <div className="flex flex-col lg:flex-row container mx-auto">
        <Sidebar />
        <div className="flex-1 mt-[4.5rem] p-4">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default Layout;
