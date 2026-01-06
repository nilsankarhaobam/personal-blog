import { Link } from "react-router-dom";
import SubNavbar from "./SubNavbar";
import NavMobileView from "./NavMobileView";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          MyBlog
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden md:flex gap-6 text-gray-300 font-medium items-center">
          
          {/* Home */}
          <li>
            <Link to="/" className="hover:text-white">
              Home
            </Link>
          </li>

          {/* Categories (mega menu) */}
          <li className="relative group">
            <span className="cursor-pointer hover:text-white">
              Categories
            </span>

            <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:block">
              <SubNavbar />
            </div>
          </li>

          {/* Contact Us (Coming Soon hover) */}
          <li className="relative group">
            <span className="cursor-pointer hover:text-white">
              Contact Us
            </span>

            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block">
              <div className="bg-gray-900 text-gray-200 border border-gray-700 rounded-lg shadow-xl px-6 py-4 w-56 text-center">
                <p className="text-sm text-gray-400">🚧 Coming Soon</p>
                <p className="mt-2 text-sm">
                  Contact section is under development.
                </p>
              </div>
            </div>
          </li>

        </ul>

        {/* Desktop search */}
        <div className="hidden md:flex items-center bg-gray-800 rounded-full px-4 py-2 w-72">
          <input
            type="text"
            id="search"
            placeholder="Search blogs..."
            className="w-full bg-transparent outline-none text-sm text-gray-200 placeholder-gray-400"
          />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Side Menu */}
      <NavMobileView isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  );
};

export default Navbar;
