import { motion } from "framer-motion";

const Badge = ({ status }) => {
  const styles = {
    Completed:
      "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    Pending:
      "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
    Failed: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
  };

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className={`
        inline-block w-24 text-center py-1 rounded-full text-xs font-semibold
        transition-all duration-300
        ${styles[status]}
      `}
    >
      {status}
    </motion.span>
  );
};

export default Badge;
