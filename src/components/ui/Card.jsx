const Card = ({ children, className = "", ...props }) => {
  return (
    <div
      className={`
        bg-white dark:bg-slate-900
        border border-gray-200 dark:border-slate-800
        rounded-md shadow-sm hover:shadow-md
        p-6
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
