import { motion } from "framer-motion";
import { skillColors } from "../data/mockAnalysis";

const SkillTag = ({ name, category, level, index = 0 }) => {
  const colorClass = skillColors[category] || skillColors.Tools;

  const levelDots = {
    Beginner: 1,
    Intermediate: 2,
    Advanced: 3,
    Expert: 4,
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className={`
        inline-flex items-center gap-2 px-3 py-1.5 
        rounded-full text-sm font-medium
        border ${colorClass}
        cursor-default
        transition-all duration-200
        hover:shadow-lg
      `}
    >
      <span>{name}</span>
      {/* Level indicator dots */}
      <div className="flex gap-0.5">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={`w-1 h-1 rounded-full ${
              i < levelDots[level] ? "bg-current opacity-100" : "bg-current opacity-30"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default SkillTag;
