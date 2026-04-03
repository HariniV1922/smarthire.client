import { motion } from "framer-motion";
import { 
  TrendingUp, 
  AlertCircle, 
  Lightbulb, 
  Target, 
  Award,
  CheckCircle2,
  XCircle,
  Zap,
  Briefcase,
  Copy,
  Check
} from "lucide-react";
import GlassCard from "../components/GlassCard";
import CircularProgress from "../components/CircularProgress";
import SkillTag from "../components/SkillTag";
import AnimatedButton from "../components/AnimatedButton";
import { mockAnalysisData } from "../data/mockAnalysis";
import { useState } from "react";

const DashboardPage = () => {
  const [copied, setCopied] = useState(false);
  const data = mockAnalysisData;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      case "Medium":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      case "Low":
        return "text-green-400 bg-green-500/10 border-green-500/20";
      default:
        return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 font-['Poppins']">
            Analysis <span className="gradient-text">Results</span>
          </h1>
          <p className="text-slate-400">
            Here&apos;s what our AI found in your resume
          </p>
        </motion.div>

        {/* Top Section - ATS Score & Skills */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* ATS Score */}
          <GlassCard className="p-8 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-white">ATS Score</h2>
            </div>
            <CircularProgress value={data.atsScore} size={140} />
            <p className="mt-4 text-sm text-slate-400 text-center">
              {data.atsScore >= 80 
                ? "Excellent! Your resume is well-optimized." 
                : data.atsScore >= 60 
                  ? "Good, but there\'s room for improvement."
                  : "Your resume needs significant improvements."
              }
            </p>
          </GlassCard>

          {/* Skills Extracted */}
          <GlassCard className="lg:col-span-2 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-white">Skills Detected</h2>
              <span className="ml-auto text-sm text-slate-400">
                {data.skills.length} skills found
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <SkillTag
                  key={skill.name}
                  name={skill.name}
                  category={skill.category}
                  level={skill.level}
                  index={index}
                />
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Job Match Section */}
        <GlassCard className="p-6 mb-6" delay={0.1}>
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-white">Job Role Matches</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {data.jobMatches.map((match, index) => (
              <motion.div
                key={match.role}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="p-4 rounded-xl bg-slate-800/50 border border-white/5 hover:border-indigo-500/30 transition-all"
              >
                <div className="text-2xl font-bold gradient-text mb-1">
                  {match.match}%
                </div>
                <div className="text-xs text-slate-400">{match.role}</div>
                <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${match.match}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Strengths */}
          <GlassCard delay={0.2}>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <h2 className="text-lg font-semibold text-white">Strengths</h2>
              </div>
              <ul className="space-y-3">
                {data.strengths.map((strength, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex gap-3 text-sm text-slate-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                    {strength}
                  </motion.li>
                ))}
              </ul>
            </div>
          </GlassCard>

          {/* Weaknesses */}
          <GlassCard delay={0.3}>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-orange-400" />
                <h2 className="text-lg font-semibold text-white">Areas to Improve</h2>
              </div>
              <ul className="space-y-3">
                {data.weaknesses.map((weakness, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex gap-3 text-sm text-slate-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                    {weakness}
                  </motion.li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </div>

        {/* Suggestions */}
        <GlassCard className="p-6 mb-6" delay={0.4}>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            <h2 className="text-lg font-semibold text-white">Improvement Suggestions</h2>
          </div>
          <div className="space-y-4">
            {data.suggestions.map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-4 rounded-xl bg-slate-800/50 border border-white/5 hover:border-indigo-500/20 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-white">{suggestion.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getPriorityColor(suggestion.priority)}`}>
                        {suggestion.priority}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400">{suggestion.description}</p>
                  </div>
                  <span className="text-xs text-slate-500 flex-shrink-0">
                    {suggestion.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Missing Keywords */}
        <GlassCard className="p-6 mb-6" delay={0.5}>
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-red-400" />
            <h2 className="text-lg font-semibold text-white">Missing Keywords</h2>
            <span className="ml-auto text-sm text-slate-400">
              Consider adding these to improve ATS matching
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.missingKeywords.map((keyword, index) => (
              <motion.span
                key={keyword}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                className="px-3 py-1.5 rounded-full text-sm bg-red-500/10 text-red-300 border border-red-500/20"
              >
                {keyword}
              </motion.span>
            ))}
          </div>
        </GlassCard>

        {/* AI Optimized Summary */}
        <GlassCard className="p-6" delay={0.6} glow>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-semibold text-white">AI-Optimized Professional Summary</h2>
            </div>
            <AnimatedButton
              variant="outline"
              size="sm"
              onClick={() => handleCopy(data.optimizedSummary)}
              icon={copied ? Check : Copy}
            >
              {copied ? "Copied!" : "Copy"}
            </AnimatedButton>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/50 border border-cyan-500/20">
            <p className="text-slate-300 leading-relaxed text-sm">
              {data.optimizedSummary}
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <AlertCircle className="w-4 h-4" />
            <span>This is an AI-generated suggestion. Review and customize it to match your experience.</span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default DashboardPage;
