import { Bell, MessageCircle, Grid, Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";

const Navbar = ({ toggleSidebar, isDesktop, sidebarOpen }) => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <motion.div
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white/90 dark:bg-slate-900/85 backdrop-blur border-b border-gray-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-30"
    >
      {/* Left - Search */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        {!isDesktop && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition text-neutral dark:text-gray-300"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            <Menu size={20} />
          </motion.button>
        )}

        <input
          type="text"
          placeholder="Search analytics..."
          className="w-full bg-gray-100/80 dark:bg-slate-800 px-4 py-2 rounded-xl outline-none text-sm dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-secondary transition"
        />
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-2 sm:gap-4 ml-4">
        {/* Icons */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition text-neutral dark:text-gray-400"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition text-neutral dark:text-gray-400 hidden sm:block"
          aria-label="Messages"
        >
          <MessageCircle size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition text-neutral dark:text-gray-400 hidden md:block"
          aria-label="Apps"
        >
          <Grid size={20} />
        </motion.button>

        {/* Invite Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden sm:block bg-linear-to-r from-secondary to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
        >
          Invite Team
        </motion.button>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition text-neutral dark:text-gray-400"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        {/* Avatar */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-8 h-8 bg-linear-to-r from-secondary to-blue-600 rounded-full cursor-pointer flex items-center justify-center text-white font-semibold text-sm"
        >
          YA
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Navbar;
