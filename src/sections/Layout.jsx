import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiHome,
  FiUser,
  FiBriefcase,
  FiMail,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { FaRegFileCode } from "react-icons/fa";

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false); // desktop collapse
  const [mobileOpen, setMobileOpen] = useState(false); // mobile drawer
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // Track active section for sidebar highlight
  const [activeSection, setActiveSection] = useState("Hero-section");

  const navLinks = [
    { name: "Home", icon: <FiHome size={20} />, id: "Hero-section" },
    { name: "Skill", icon: <FaRegFileCode size={20} />, id: "skill-section" },
    { name: "About", icon: <FiUser size={20} />, id: "about-section" },
    { name: "Projects", icon: <FiBriefcase size={20} />, id: "project-section" },
    { name: "Contact", icon: <FiMail size={20} />, id: "contact-section" }, // if you have contact section
  ];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Scroll handler for navigation buttons
  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={`flex h-screen ${
        darkMode ? "bg-gray-950" : "bg-gray-50"
      } transition-colors duration-300`}
    >
      {/* ===== Sidebar ===== */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-30 flex flex-col
          ${
            darkMode
              ? "bg-gradient-to-b from-gray-900/90 via-gray-800/80 to-gray-900/90 text-gray-200"
              : "bg-gradient-to-b from-white/80 to-gray-100/80 text-gray-800"
          }
          backdrop-blur-xl shadow-2xl border-r border-gray-700/20
          transition-all duration-500 ease-in-out
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between h-16 px-4 border-b ${
            darkMode ? "border-gray-700/50" : "border-gray-300/30"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!collapsed ? (
              <motion.h2
                key="full"
                className="text-lg font-extrabold p-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                My Portfolio
              </motion.h2>
            ) : (
              <motion.h2
                key="short"
                className="text-sm font-semibold bg-gradient-to-r from-indigo-400 to-blue-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                Vishal
              </motion.h2>
            )}
          </AnimatePresence>

          <button
            className="md:hidden text-gray-500 hover:text-red-500 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex flex-col flex-1 p-3 space-y-2 mt-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                  ${
                    isActive
                      ? "bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-lg scale-[1.02]"
                      : darkMode
                      ? "hover:bg-gray-800/70 text-gray-300 hover:text-white hover:scale-105 hover:shadow-md"
                      : "hover:bg-gray-200/70 text-gray-600 hover:text-indigo-700 hover:scale-105 hover:shadow-md"
                  }
                  ${collapsed ? "justify-center" : "justify-start"}`}
              >
                {link.icon}
                {!collapsed && <span>{link.name}</span>}
              </button>
            );
          })}
        </nav>

        {/* Collapse Button */}
        <div
          className={`hidden md:block p-3 border-t ${
            darkMode ? "border-gray-700/50" : "border-gray-300/30"
          }`}
        >
          <button
            className={`w-full flex items-center justify-center rounded-full p-2 transition-all duration-300
              ${
                darkMode
                  ? "bg-gray-800 hover:bg-gray-700 text-gray-200 shadow-md"
                  : "bg-gray-200 hover:bg-gray-300 shadow-md"
              }`}
            onClick={() => setCollapsed(!collapsed)}
          >
            <FiMenu size={20} />
          </button>
        </div>
      </aside>

      {/* ===== Main Content ===== */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header
          className={`sticky top-0 z-20 flex items-center justify-between backdrop-blur-lg shadow-lg border-b border-white/20 px-4 py-3 transition-all duration-500 ${
            darkMode
              ? "bg-gradient-to-r from-gray-900/80 via-gray-800/70 to-gray-900/80 text-white"
              : "bg-gradient-to-r from-white/70 via-gray-100/70 to-white/70 text-gray-800"
          }`}
        >
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-500 hover:text-indigo-500 transition-colors"
            onClick={() => setMobileOpen(true)}
          >
            <FiMenu size={28} />
          </button>

          {/* Middle: Search bar */}
          <div className="hidden md:flex flex-1 mx-4">
            <input
              type="text"
              placeholder="Search..."
              className={`w-full max-w-md px-4 py-2 rounded-full outline-none shadow-inner backdrop-blur-md ${
                darkMode
                  ? "bg-gray-800/50 placeholder-gray-400 text-white focus:ring-2 focus:ring-indigo-500"
                  : "bg-white/50 placeholder-gray-500 text-gray-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
              }`}
            />
          </div>

          {/* Right: Theme Toggle + Profile */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-md hover:scale-110 hover:shadow-lg transition-transform"
            >
              {darkMode ? (
                <FiSun size={18} className="text-yellow-300" />
              ) : (
                <FiMoon size={18} className="text-white" />
              )}
            </button>
            <span className="hidden sm:inline font-medium">Vishal</span>
            <img
              src=""
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-indigo-500 hover:rotate-6 hover:scale-110 transition-transform duration-300"
            />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
