import { X } from "lucide-react";
import { SIDEBAR_ITEMS } from "../../constants/data";
import { motion } from "framer-motion";

const Sidebar = ({ isOpen, isDesktop, toggleSidebar }) => {
  const shouldShowSidebar = isDesktop || isOpen;

  return (
    <>
      {/* Mobile Overlay */}
      {!isDesktop && isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ x: shouldShowSidebar ? 0 : -256 }}
        transition={{ duration: 0.3 }}
        className={`
          fixed lg:static z-50 lg:z-0
          h-screen w-64
          bg-white/95 dark:bg-slate-900/95 backdrop-blur
          border-r border-gray-200 dark:border-slate-800
          flex flex-col justify-between
          overflow-y-auto
          shadow-xl lg:shadow-none
        `}
      >
        {/* Top Section */}
        <div>
          {/* Logo with Close Button */}
          <div className="p-6 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-primary dark:text-white">
                DataPulse
              </h1>
              <p className="text-xs text-neutral dark:text-slate-400 tracking-wide">
                ENTERPRISE TIER
              </p>
            </div>
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-neutral hover:text-primary transition"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menu */}
          <nav className="p-4 space-y-2">
            {SIDEBAR_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <SidebarItem icon={<Icon size={18} />} label={item.label} active={index === 0} />
                </motion.div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-linear-to-r from-secondary/30 to-secondary/10 dark:from-secondary/20 dark:to-secondary/5 p-4 rounded-xl"
          >
            <p className="text-sm font-semibold text-primary dark:text-white">
              Upgrade Plan
            </p>
            <p className="text-xs text-neutral mb-3">
              Unlock advanced analytics and seats.
            </p>
            <button className="w-full bg-linear-to-r from-secondary to-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300">
              Upgrade Now
            </button>
          </motion.div>

          <div className="mt-4 text-sm text-neutral dark:text-slate-400 space-y-3">
            <button className="w-full text-left hover:text-primary dark:hover:text-white transition">
              Support
            </button>
            <button className="w-full text-left hover:text-primary dark:hover:text-white transition">
              Logout
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

const SidebarItem = ({ icon, label, active }) => {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      className={`
        flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer
        transition-all duration-300
        ${
          active
            ? "bg-secondary/10 dark:bg-secondary/20 text-secondary font-semibold"
            : "text-neutral hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-primary"
        }
      `}
    >
      {icon}
      <span>{label}</span>
    </motion.div>
  );
};

export default Sidebar;
