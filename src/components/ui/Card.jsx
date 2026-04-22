import { motion } from "framer-motion";

const Card = ({ children, className = "", ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`
        bg-white dark:bg-slate-900
        border border-gray-200 dark:border-slate-800
        rounded-2xl shadow-sm hover:shadow-md
        p-6
        transition-all duration-300
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
