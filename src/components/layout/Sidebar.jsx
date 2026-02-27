import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Home, FileText, History, Trophy, Menu } from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar() {

  // ✅ Default collapsed on first load
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem("sidebar");
    if (saved === null) return true; // first time → collapsed
    return saved === "collapsed";
  });

  // ✅ Persist sidebar state
  useEffect(() => {
    localStorage.setItem("sidebar", collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  const linkStyle =
    "flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-200";

  return (
    <motion.div
      animate={{ width: collapsed ? 80 : 240 }}
      transition={{ duration: 0.3 }}
      className="bg-white/10 backdrop-blur-xl border-r border-white/20 text-white p-4 hidden md:flex flex-col"
    >

      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mb-6 p-2 hover:bg-white/20 rounded-lg transition"
      >
        <Menu size={20} />
      </button>

      <nav className="flex flex-col gap-4">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-white/20" : ""}`
          }
        >
          <Home size={18} />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink
          to="/generate"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-white/20" : ""}`
          }
        >
          <FileText size={18} />
          {!collapsed && <span>Generate Quiz</span>}
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-white/20" : ""}`
          }
        >
          <History size={18} />
          {!collapsed && <span>History</span>}
        </NavLink>

        <NavLink
          to="/leaderboard"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-white/20" : ""}`
          }
        >
          <Trophy size={18} />
          {!collapsed && <span>Leaderboard</span>}
        </NavLink>

      </nav>
    </motion.div>
  );
}
