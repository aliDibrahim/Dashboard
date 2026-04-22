import { motion } from "framer-motion";
import Badge from "../ui/Badge";
import { TRANSACTIONS } from "../../constants/data";

const TransactionsTable = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Recent Transactions
          </h2>
          <p className="text-sm text-neutral dark:text-gray-400 mt-1">
            Latest customer payments
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm text-secondary font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition"
        >
          View All →
        </motion.button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-neutral dark:text-gray-400 border-b border-gray-200 dark:border-slate-800">
              <th className="pb-4 font-semibold">ID</th>
              <th className="pb-4 font-semibold">Customer</th>
              <th className="pb-4 font-semibold">Amount</th>
              <th className="pb-4 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody>
            {TRANSACTIONS.map((transaction, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                className="border-b border-gray-200 dark:border-slate-800 last:border-none transition-colors"
              >
                <td className="py-4 font-medium text-primary dark:text-white">
                  {transaction.id}
                </td>

                <td className="py-4 text-neutral dark:text-gray-300">
                  {transaction.customer}
                </td>

                <td className="py-4 font-semibold text-primary dark:text-white">
                  {transaction.amount}
                </td>

                <td className="py-4">
                  <Badge status={transaction.status} />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default TransactionsTable;
