import { useState } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-[#00897B]  shadow-xl fixed w-full z-50 py-1.5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/">
            <div className="flex items-center space-x-2 cursor-pointer">
              <img
                src="https://cdn.pixabay.com/photo/2024/03/14/02/28/four-leaf-clover-8632218_1280.png"
                alt="Brand Logo"
                className="w-12 h-13"
              />
              <span className="font-bold text-lg pl-1 text-[#E8F5E9]">
                Plantiya
              </span>
            </div>
          </Link>

          <div className="hidden md:flex space-x-6 w-1/2 items-center relative">
            <input
              type="text"
              placeholder="Search Plants for your Home/Garden..."
              className="border rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <SearchIcon className="cursor-pointer absolute right-8" />
          </div>
          <Link to="/sign-up">
            <div className="hidden md:flex space-x-6 items-center">Login</div>
          </Link>
          <div className="hidden md:flex space-x-6 items-center">
            <ShoppingCartIcon className="cursor-pointer hover:text-teal-500" />
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <input
            type="text"
            placeholder="Search products"
            className="w-full border rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <div className="flex items-center space-x-4 mt-2">
            <ShoppingCartIcon className="cursor-pointer" />
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>
              Products
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
