import { useState } from "react";
import { Leaf, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-lg shadow-md z-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Leaf className="text-green-600" size={30} />
          <h1 className="text-2xl font-bold text-green-700">
            EcoVerse
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-10 text-gray-700 font-medium">

          <li>
            <Link
              to="/"
              className={`${
                isActive("/")
                  ? "text-green-600 font-bold"
                  : "hover:text-green-600"
              }`}
            >
              Home
            </Link>
          </li>

          <li>
            <a href="#features" className="hover:text-green-600">
              Features
            </a>
          </li>

          <li>
            <Link
              to="/dashboard"
              className={`${
                isActive("/dashboard")
                  ? "text-green-600 font-bold"
                  : "hover:text-green-600"
              }`}
            >
              Dashboard
            </Link>
          </li>

          <li>
            <a href="#contact" className="hover:text-green-600">
              Contact
            </a>
          </li>

        </ul>

        {/* Desktop Button */}
        <Link
          to="/login"
          className="hidden lg:block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full"
        >
          Get Started
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X size={30} />
          ) : (
            <Menu size={30} />
          )}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="lg:hidden bg-white shadow-lg">

          <div className="flex flex-col p-6 gap-5">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <a
              href="#features"
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>

            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </Link>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="bg-green-600 text-white rounded-xl py-3 text-center"
            >
              Get Started
            </Link>

          </div>

        </div>

      )}

    </nav>
  );
}

export default Navbar;