import { useState } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);

  return (
    <nav className="bg-[#00897B] shadow-xl fixed w-full z-50 py-1.5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-evenly h-16 items-center">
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

          <Link to="/user-login">
            <div className="hidden md:flex space-x-6 items-center text-[#E8F5E9] hover:text-teal-200 transition-colors duration-200">
              Login
            </div>
          </Link>
          
          <Link to="/sign-up">
            <div className="hidden md:flex space-x-6 items-center text-[#E8F5E9] hover:text-teal-200 transition-colors duration-200">
              Sign Up
            </div>
          </Link>

          {/* Manage Products with hover submenu - Fixed positioning */}
          <div className="hidden md:flex space-x-6 items-center relative">
            <div
              className="cursor-pointer text-[#E8F5E9] hover:text-teal-200 transition-colors duration-200 py-2"
              onMouseEnter={() => setManageOpen(true)}
              onMouseLeave={() => setManageOpen(false)}
            >
              <span>Manage Products</span>
              
              {/* Dropdown Menu with proper z-index and positioning */}
              <div 
                className={`absolute top-full left-0 mt-1 bg-white text-black shadow-lg rounded-md py-2 w-48 transform transition-all duration-200 ${
                  manageOpen 
                    ? 'opacity-100 visible translate-y-0' 
                    : 'opacity-0 invisible -translate-y-2'
                }`}
                style={{ zIndex: 60 }}
                onMouseEnter={() => setManageOpen(true)}
                onMouseLeave={() => setManageOpen(false)}
              >
                <Link
                  to="/upload-products"
                  className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-150 cursor-pointer"
                  onClick={() => setManageOpen(false)}
                >
                  Upload Products
                </Link>
                <Link
                  to="/delete-products"
                  className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-150 cursor-pointer"
                  onClick={() => setManageOpen(false)}
                >
                  Delete Products
                </Link>
                <Link
                  to="/update-products"
                  className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-150 cursor-pointer"
                  onClick={() => setManageOpen(false)}
                >
                  Update Products
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden md:flex space-x-6 items-center">
            <ShoppingCartIcon className="cursor-pointer text-[#E8F5E9] hover:text-teal-200 transition-colors duration-200" />
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#E8F5E9]">
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-[#00897B]">
          <input
            type="text"
            placeholder="Search products"
            className="w-full border rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <div className="flex flex-col space-y-2 mt-4">
            <div className="flex items-center space-x-4">
              <ShoppingCartIcon className="cursor-pointer text-[#E8F5E9]" />
              <Link 
                to="/" 
                onClick={() => setMenuOpen(false)}
                className="text-[#E8F5E9] hover:text-teal-200"
              >
                Home
              </Link>
              <Link 
                to="/products" 
                onClick={() => setMenuOpen(false)}
                className="text-[#E8F5E9] hover:text-teal-200"
              >
                Products
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link 
                to="/user-login" 
                onClick={() => setMenuOpen(false)}
                className="text-[#E8F5E9] hover:text-teal-200"
              >
                Login
              </Link>
              <Link 
                to="/sign-up" 
                onClick={() => setMenuOpen(false)}
                className="text-[#E8F5E9] hover:text-teal-200"
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile Manage Products */}
            <div className="relative">
              <span
                onClick={() => setManageOpen(!manageOpen)}
                className="cursor-pointer text-[#E8F5E9] hover:text-teal-200 block py-2"
              >
                Manage Products
              </span>
              {manageOpen && (
                <div className="bg-white text-black shadow-lg rounded-md py-2 w-full mt-2">
                  <Link
                    to="/upload-products"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => {
                      setManageOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    Upload Products
                  </Link>
                  <Link
                    to="/delete-products"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => {
                      setManageOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    Delete Products
                  </Link>
                  <Link
                    to="/update-products"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => {
                      setManageOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    Update Products
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}