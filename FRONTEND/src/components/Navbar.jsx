import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const toggleTheme = () => {
    const newTheme = darkMode ? "light" : "dark";
    document.documentElement.classList.toggle("dark", !darkMode);
    localStorage.setItem("theme", newTheme);
    setDarkMode(!darkMode);
  };

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md fixed w-full top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/home" className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
          🎨 AuraCanvas
        </Link>

        <div className="flex items-center space-x-6">
          <Link to="/gallery" className="hover:text-indigo-600 dark:hover:text-indigo-400">Gallery</Link>
          <Link to="/upload" className="hover:text-indigo-600 dark:hover:text-indigo-400">Upload</Link>
          <button
            onClick={toggleTheme}
            className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
          {user && (
            <button
              onClick={logout}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-500"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
