import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const AnimatedButton = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon: Icon,
  className = "",
  type = "button",
}) => {
  const variants = {
    primary: `
      bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600
      hover:from-indigo-500 hover:via-violet-500 hover:to-indigo-500
      text-white
      shadow-lg shadow-indigo-500/25
      hover:shadow-xl hover:shadow-indigo-500/40
      border-0
    `,
    secondary: `
      bg-slate-800/60
      hover:bg-slate-700/60
      text-slate-200
      border border-white/10
      hover:border-indigo-500/30
    `,
    outline: `
      bg-transparent
      hover:bg-indigo-500/10
      text-indigo-400
      border border-indigo-500/30
      hover:border-indigo-500/50
    `,
    ghost: `
      bg-transparent
      hover:bg-white/5
      text-slate-300
      hover:text-white
      border-0
    `,
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`
        relative overflow-hidden
        inline-flex items-center justify-center gap-2
        font-medium
        rounded-xl
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {/* Shimmer effect */}
      {!disabled && !loading && variant === "primary" && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      )}

      {/* Loading spinner */}
      {loading && (
        <Loader2 className="w-5 h-5 animate-spin" />
      )}

      {/* Icon */}
      {Icon && !loading && (
        <Icon className="w-5 h-5" />
      )}

      {/* Button text */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default AnimatedButton;
