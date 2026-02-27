import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout, getUsername } from "../../services/authService";
import { motion, AnimatePresence } from "framer-motion";
import { User, History, LogOut } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../ui/ThemeContext";
import { Sun, Moon } from "lucide-react";
import { Menu } from "lucide-react";


export default function Navbar({ toggleSidebar }) {
  const navigate = useNavigate();
  const username = getUsername();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { darkMode, toggleTheme } = useContext(ThemeContext);


  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
<div className="h-16 sticky top-4 mx-6 rounded-2xl 
                bg-white/10 backdrop-blur-2xl 
                border border-white/20 
                flex items-center justify-between px-6 text-white 
                shadow-xl z-50">

      {/* Title */}
      <h1 className="text-xl font-bold tracking-wide">
        AI Quiz Platform
      </h1>

     {/* Right Section */}
<div className="flex items-center gap-4">

  {/* Theme Toggle */}
  <button
    onClick={toggleTheme}
    className="p-2 rounded-lg hover:bg-white/20 transition"
  >
    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
  </button>

  {/* Profile Avatar */}
  <div className="relative group">

    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-indigo-700 font-bold text-lg cursor-pointer hover:scale-105 transition">
      {username?.charAt(0).toUpperCase()}
    </div>

    {/* Dropdown */}
    <div className="absolute right-0 mt-2 w-52 bg-white text-gray-800 rounded-xl shadow-2xl overflow-hidden 
                    opacity-0 invisible scale-95 
                    group-hover:opacity-100 group-hover:visible group-hover:scale-100 
                    transition-all duration-200 origin-top-right z-50">

      <div className="px-4 py-3 border-b text-sm font-medium">
        {username}
      </div>

      <button
        onClick={() => navigate("/dashboard")}
        className="w-full text-left px-4 py-3 hover:bg-gray-100 text-sm"
      >
        Profile
      </button>

      <button
        onClick={() => navigate("/history")}
        className="w-full text-left px-4 py-3 hover:bg-gray-100 text-sm"
      >
        History
      </button>

      <button
        onClick={handleLogout}
        className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 text-sm"
      >
        Logout
      </button>

    </div>
  </div>
</div>
    </div>
  );
}
