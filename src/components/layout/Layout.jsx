import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const location = useLocation();
  const hideSidebarRoutes = ["/quiz"];
const shouldHideSidebar = hideSidebarRoutes.includes(location.pathname);


  return (
<div className="flex min-h-screen 
                bg-gradient-to-br 
                from-indigo-900 via-purple-900 to-pink-800
                dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

      {/* Sidebar */}
{!shouldHideSidebar && <Sidebar />}

      {/* Right Section */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <Navbar />

      <motion.main
  key={location.pathname}
  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
  transition={{ duration: 0.4 }}
  className="flex-1 p-8 text-white overflow-y-auto relative z-0"
>
  {children}
</motion.main>


      </div>
    </div>
  );
}
