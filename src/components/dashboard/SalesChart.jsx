import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { SALES_DATA, SALES_COLORS } from "../../constants/data";

const SalesChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-md border border-gray-200 dark:border-slate-800 shadow-sm"
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-primary dark:text-white">
          Sales by Category
        </h2>
        <p className="text-sm text-neutral dark:text-gray-400 mt-1">
          Performance per department
        </p>
      </div>

      {/* Chart */}
      <div className="h-56 flex items-center justify-center relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={SALES_DATA}
              innerRadius={60}
              outerRadius={80}
              dataKey="value"
              animationDuration={800}
            >
              {SALES_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={SALES_COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center text */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="absolute text-center"
        >
          <p className="text-2xl sm:text-3xl font-bold text-primary dark:text-white">
            82%
          </p>
          <p className="text-sm text-neutral dark:text-gray-400 mt-1">
            Efficiency
          </p>
        </motion.div>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-gray-200 dark:border-slate-800 "
      >
        {SALES_DATA.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="p-1 bg-gray-200 dark:bg-slate-700 rounded-full">
              <span
                className="w-3 h-3 rounded-full block "
                style={{ backgroundColor: SALES_COLORS[index] }}
              />
            </div>
            <span className="text-xs text-neutral dark:text-gray-400">
              {item.name}
            </span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default SalesChart;
