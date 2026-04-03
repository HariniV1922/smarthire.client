import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, BarChart3, FileText, Sparkles, CheckCircle2 } from "lucide-react";
import AnimatedButton from "../components/AnimatedButton";
import GlassCard from "../components/GlassCard";

const LandingPage = ({ onGetStarted }) => {
  const features = [
    {
      icon: Zap,
      title: "Instant Analysis",
      description: "Get comprehensive resume feedback in seconds with our advanced AI engine.",
    },
    {
      icon: Shield,
      title: "ATS Optimization",
      description: "Ensure your resume passes through Applicant Tracking Systems with high scores.",
    },
    {
      icon: BarChart3,
      title: "Skills Insights",
      description: "Discover your skill strengths and identify gaps for your target roles.",
    },
    {
      icon: FileText,
      title: "Smart Suggestions",
      description: "Receive actionable recommendations to improve your resume content.",
    },
  ];

  const stats = [
    { value: "50K+", label: "Resumes Analyzed" },
    { value: "92%", label: "Success Rate" },
    { value: "4.9", label: "User Rating" },
    { value: "30+", label: "Industries" },
  ];

  const steps = [
    "Upload your resume (PDF or DOCX)",
    "AI analyzes your content instantly",
    "Get detailed insights and scores",
    "Apply suggestions and improve",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">AI-Powered Resume Analysis</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 font-['Poppins']"
            >
              <span className="text-white">SmartHire</span>
              <br />
              <span className="gradient-text">AI Resume Analyzer</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Let AI analyze your resume and unlock better career opportunities. 
              Get instant ATS scores, skill insights, and personalized improvement suggestions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <AnimatedButton size="lg" onClick={onGetStarted} icon={ArrowRight}>
                Analyze Resume
              </AnimatedButton>
              <AnimatedButton variant="outline" size="lg">
                View Demo
              </AnimatedButton>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 flex flex-wrap justify-center gap-8 text-slate-500 text-sm"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Free to use
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                No signup required
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Instant results
              </span>
            </motion.div>
          </div>
        </div>

        {/* Animated illustration placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-5xl mx-auto mt-16 px-4"
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
            
            {/* Mock UI */}
            <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center gap-2 mb-4 px-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="flex-1 text-center text-xs text-slate-500">SmartHire Dashboard Preview</div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 space-y-4">
                  <div className="bg-slate-800/50 rounded-xl p-4 h-32 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">78</span>
                    </div>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4 space-y-2">
                    <div className="h-2 bg-slate-700 rounded w-3/4" />
                    <div className="h-2 bg-slate-700 rounded w-1/2" />
                    <div className="h-2 bg-slate-700 rounded w-2/3" />
                  </div>
                </div>
                <div className="col-span-2 space-y-4">
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="flex flex-wrap gap-2">
                      {["React", "TypeScript", "Node.js", "Python", "AWS", "Docker"].map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 rounded-xl p-4 space-y-2">
                      <div className="h-3 bg-green-500/20 rounded w-full" />
                      <div className="h-3 bg-green-500/20 rounded w-5/6" />
                      <div className="h-3 bg-green-500/20 rounded w-4/5" />
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4 space-y-2">
                      <div className="h-3 bg-orange-500/20 rounded w-full" />
                      <div className="h-3 bg-orange-500/20 rounded w-3/4" />
                      <div className="h-3 bg-orange-500/20 rounded w-5/6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-['Poppins']">
              Why Choose <span className="gradient-text">SmartHire</span>?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Our AI-powered platform provides comprehensive resume analysis to help you stand out in the job market.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <GlassCard key={feature.title} delay={index * 0.1}>
                <div className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-['Poppins']">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Get your resume analyzed in just a few simple steps.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-all">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-4 text-white font-bold">
                    {index + 1}
                  </div>
                  <p className="text-slate-300 text-sm">{step}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <GlassCard glow className="text-center p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-['Poppins']">
              Ready to Optimize Your Resume?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Join thousands of job seekers who have improved their resumes and landed their dream jobs with SmartHire.
            </p>
            <AnimatedButton size="lg" onClick={onGetStarted}>
              Get Started for Free
            </AnimatedButton>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
