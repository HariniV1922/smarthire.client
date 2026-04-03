import { motion } from "framer-motion";

const GlassCard = ({
  children,
  className = "",
  hover = true,
  glow = false,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={
        hover
          ? {
              y: -4,
              transition: { duration: 0.2 },
            }
          : undefined
      }
      className={`
        relative overflow-hidden
        bg-slate-800/40 
        backdrop-blur-xl 
        border border-white/10 
        rounded-2xl
        ${glow ? "shadow-lg shadow-indigo-500/10" : ""}
        ${hover ? "hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/20" : ""}
        transition-all duration-300
        ${className}
      `}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-cyan-500/5 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default GlassCard;
