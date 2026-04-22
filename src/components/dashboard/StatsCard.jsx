import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

const StatsCard = ({ title, value, change, isPositive, icon }) => {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-800 hover:shadow-md transition-all duration-300"
    >
      {/* Top */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm text-neutral dark:text-gray-400 font-medium">
          {title}
        </h3>
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-secondary dark:text-blue-400"
        >
          {icon}
        </motion.div>
      </div>

      {/* Value */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-2xl sm:text-3xl font-bold text-primary dark:text-white"
      >
        {value}
      </motion.h2>

      {/* Change */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 mt-3"
      >
        {isPositive ? (
          <TrendingUp size={16} className="text-green-500" />
        ) : (
          <TrendingDown size={16} className="text-red-500" />
        )}
        <span
          className={`text-sm font-semibold ${
            isPositive ? "text-green-500" : "text-red-500"
          }`}
        >
          {change}
        </span>
      </motion.div>

      {/* Progress bar */}
      <div className="mt-4 h-2 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "66%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full bg-linear-to-r from-secondary to-blue-400 rounded-full"
        />
      </div>
    </motion.div>
  );
};

export default StatsCard;
