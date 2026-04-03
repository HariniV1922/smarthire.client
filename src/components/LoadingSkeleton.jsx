import { motion } from "framer-motion";

const SkeletonPulse = ({ className }) => (
  <motion.div
    className={`bg-slate-700/50 rounded ${className}`}
    animate={{
      opacity: [0.5, 0.8, 0.5],
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

export const CardSkeleton = () => (
  <div className="bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
    <div className="flex items-center gap-4">
      <SkeletonPulse className="w-12 h-12 rounded-xl" />
      <div className="flex-1 space-y-2">
        <SkeletonPulse className="h-4 w-1/3" />
        <SkeletonPulse className="h-3 w-1/2" />
      </div>
    </div>
    <SkeletonPulse className="h-20 w-full" />
    <div className="flex gap-2">
      <SkeletonPulse className="h-8 w-20 rounded-full" />
      <SkeletonPulse className="h-8 w-24 rounded-full" />
      <SkeletonPulse className="h-8 w-16 rounded-full" />
    </div>
  </div>
);

export const AnalysisSkeleton = () => (
  <div className="max-w-6xl mx-auto space-y-6">
    {/* Header skeleton */}
    <div className="flex flex-col md:flex-row gap-6">
      <div className="flex-1 bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <div className="flex items-center justify-center">
          <SkeletonPulse className="w-32 h-32 rounded-full" />
        </div>
      </div>
      <div className="flex-[2] bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
        <SkeletonPulse className="h-6 w-1/4" />
        <div className="flex flex-wrap gap-2">
          {[...Array(8)].map((_, i) => (
            <SkeletonPulse key={i} className="h-8 w-20 rounded-full" />
          ))}
        </div>
      </div>
    </div>

    {/* Content skeleton */}
    <div className="grid md:grid-cols-2 gap-6">
      <CardSkeleton />
      <CardSkeleton />
    </div>

    <CardSkeleton />
  </div>
);

export const UploadSkeleton = () => (
  <div className="max-w-2xl mx-auto">
    <div className="bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-12">
      <div className="flex flex-col items-center space-y-6">
        <SkeletonPulse className="w-24 h-24 rounded-full" />
        <SkeletonPulse className="h-6 w-48" />
        <SkeletonPulse className="h-4 w-64" />
        <SkeletonPulse className="h-12 w-40 rounded-xl" />
      </div>
    </div>
  </div>
);

export default { CardSkeleton, AnalysisSkeleton, UploadSkeleton };
