import { useState } from "react";
import { FiMenu, FiX, FiHome, FiUser, FiBriefcase, FiMail } from "react-icons/fi";

export default function ResponsiveNav() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navLinks = [
    { name: "Home", icon: <FiHome />, href: "#" },
    { name: "About", icon: <FiUser />, href: "#" },
    { name: "Projects", icon: <FiBriefcase />, href: "#" },
    { name: "Contact", icon: <FiMail />, href: "#" },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:inset-auto`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-indigo-600">My Portfolio</h2>
          <button
            className="md:hidden text-gray-600 hover:text-indigo-600"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <FiX size={24} />
          </button>
        </div>

        <nav className="flex flex-col p-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-700 transition"
            >
              {link.icon}
              <span className="text-md font-medium">{link.name}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* Content area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="flex items-center justify-between bg-white shadow px-4 py-3 md:px-6">
          <button
            className="text-gray-600 hover:text-indigo-600 md:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <FiMenu size={28} />
          </button>
          <h1 className="text-2xl font-bold text-indigo-700">Dashboard</h1>
          <div>{/* Optional right side items, e.g., user menu */}</div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6">Welcome to your portfolio</h2>
            <p className="text-gray-700 mb-6">
              This is a responsive sidebar and navbar layout built with React and Tailwind CSS.
            </p>
            {/* Your content here */}
          </div>
        </main>
      </div>
    </div>
  );
}
