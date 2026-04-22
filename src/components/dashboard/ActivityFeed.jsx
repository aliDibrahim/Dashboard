import { motion } from "framer-motion";
import { ACTIVITIES } from "../../constants/data";

const ActivityFeed = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm"
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-primary dark:text-white">
          System Activity
        </h2>

        <p className="text-sm text-neutral dark:text-gray-400 mt-1">
          Recent platform events
        </p>
      </div>

      {/* Activities */}
      <div className="space-y-5">
        {ACTIVITIES.map((activity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ x: 4 }}
            className="flex items-start gap-3 group cursor-pointer"
          >
            {/* Dot */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="w-3 h-3 mt-1.5 rounded-full bg-linear-to-r from-secondary to-blue-400 shrink-0"
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-primary dark:text-white group-hover:text-secondary transition">
                {activity.title}
              </p>
              <p className="text-xs text-neutral dark:text-gray-500 mt-1">
                {activity.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View More */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full mt-6 pt-6 border-t border-gray-200 dark:border-slate-800 text-sm text-secondary font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition"
      >
        View All Activity →
      </motion.button>
    </motion.div>
  );
};

export default ActivityFeed;
