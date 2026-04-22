import { motion } from "framer-motion";

const Button = ({
  children,
  className = "",
  variant = "primary",
  ...props
}) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-secondary to-blue-600 text-white hover:shadow-lg",
    secondary:
      "bg-gray-100 dark:bg-slate-800 text-primary dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700",
    ghost:
      "text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        px-4 py-2 rounded-xl
        hover:shadow-lg
        transition-all duration-300
        text-sm font-medium
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
