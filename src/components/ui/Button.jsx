import { motion } from "framer-motion";

const Button = ({ children, className = "", ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.95 }}
      className={`
      bg-primary dark:bg-secondary
      text-white px-4 py-2 rounded-sm text-sm font-medium hover:shadow-lg
       cursor-pointer
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
