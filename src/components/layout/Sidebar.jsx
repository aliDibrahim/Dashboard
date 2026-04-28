import { Headset, LogOut, X } from "lucide-react";
import { SIDEBAR_ITEMS } from "../../constants/data";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const Sidebar = ({
  isOpen,
  isDesktop,
  toggleSidebar,
  currentPage,
  onPageChange,
}) => {
  const shouldShowSidebar = isDesktop || isOpen;
  const handleItemClick = (id) => {
    onPageChange(id);
    if (!isDesktop) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {!isDesktop && isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={toggleSidebar}
          className="fixed inset-0 z-40 bg-slate-950/45 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ x: shouldShowSidebar ? 0 : "-100%" }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`
          sidebar-shell fixed lg:static z-50 lg:z-0
          h-screen w-64
          bg-white dark:bg-slate-900 lg:bg-white/95 lg:dark:bg-slate-900/95 lg:backdrop-blur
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
                Dashboard
              </h1>
              <p className="text-xs text-neutral dark:text-slate-400 tracking-wide">
                Analytics & Insights
              </p>
            </div>
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-neutral hover:text-primary dark:hover:text-white cursor-pointer duration-300"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menu */}
          <nav className="space-y-2 mt-4 overflow-x-hidden">
            {SIDEBAR_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  <SidebarItem
                    icon={<Icon size={18} />}
                    label={item.label}
                    active={currentPage === item.id}
                    onClick={() => handleItemClick(item.id)}
                  />
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-6 border-t border-gray-200 dark:border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-linear-to-r from-secondary/30 to-secondary/10 dark:from-secondary/20 dark:to-secondary/5 p-4 rounded-sm"
          >
            <p className="text-sm font-semibold text-primary dark:text-white">
              Upgrade Plan
            </p>
            <p className="text-xs text-neutral mb-3">
              Unlock advanced analytics and seats.
            </p>
            <Button className="w-full"> Save Preferences</Button>
          </motion.div>

          <div className="mt-4 text-sm text-neutral dark:text-slate-400 space-y-3">
            <motion.button
              whileHover={{ x: 4 }}
              className="w-full text-left hover:text-primary dark:hover:text-white transition inline-flex items-center gap-2 cursor-pointer"
            >
              <Headset size={16} />
              Support
            </motion.button>
            <motion.button
              whileHover={{ x: 4 }}
              className="w-full text-left hover:text-primary dark:hover:text-white transition inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut size={16} />
              Logout
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

const SidebarItem = ({ icon, label, active, onClick }) => {
  return (
    <motion.button
      whileHover={{ x: 4 }}
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-6 py-2.5  cursor-pointer
        transition-[background-color,color,box-shadow] duration-200
    
       hover:shadow-[-8px_0_0_0_black] dark:hover:shadow-[-8px_0_0_0_white]
        ${
          active
            ? "bg-secondary/10 dark:bg-secondary/20 text-secondary font-semibold"
            : "text-neutral hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-white"
        }
      `}
    >
      {icon}
      <span>{label}</span>
    </motion.button>
  );
};

export default Sidebar;
