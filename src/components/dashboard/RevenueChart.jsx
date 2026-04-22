import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useState } from "react";
import { motion } from "framer-motion";
import { REVENUE_DATASETS } from "../../constants/data";
import { useTheme } from "../../context/ThemeContext";

const RevenueChart = () => {
  const [filter, setFilter] = useState("month");
  const { darkMode } = useTheme();

  const gridColor = darkMode ? "#334155" : "#e2e8f0";
  const textColor = darkMode ? "#cbd5e1" : "#64748b";
  const strokeColor = darkMode ? "#60a5fa" : "#3B82F6";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Revenue Analytics
          </h2>
          <p className="text-sm text-neutral dark:text-gray-400 mt-1">
            Monthly & Yearly trends
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {["month", "year"].map((option) => (
            <motion.button
              key={option}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(option)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                filter === option
                  ? "bg-linear-to-r from-secondary to-blue-600 text-white shadow-md"
                  : "bg-gray-100 dark:bg-slate-800 text-neutral dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700"
              }`}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <motion.div
        key={filter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="h-72 -mx-2"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_DATASETS[filter]}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.8} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />

            <XAxis
              dataKey="name"
              stroke={textColor}
              style={{ fontSize: "12px" }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? "#1e293b" : "#fff",
                border: `1px solid ${darkMode ? "#334155" : "#e2e8f0"}`,
                borderRadius: "8px",
                color: darkMode ? "#e2e8f0" : "#0f172a",
              }}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke={strokeColor}
              fillOpacity={1}
              fill="url(#colorRevenue)"
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

export default RevenueChart;
