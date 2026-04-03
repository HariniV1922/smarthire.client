import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, X, Check, AlertCircle, File } from "lucide-react";
import AnimatedButton from "../components/AnimatedButton";
import GlassCard from "../components/GlassCard";

const UploadPage = ({ onAnalyze, onLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const acceptedTypes = [".pdf", ".docx", ".doc"];
  const maxSize = 10 * 1024 * 1024; // 10MB

  const validateFile = (file) => {
    const extension = `.${file.name.split(".").pop().toLowerCase()}`;
    if (!acceptedTypes.includes(extension)) {
      return "Please upload a PDF or DOCX file.";
    }
    if (file.size > maxSize) {
      return "File size must be less than 10MB.";
    }
    return null;
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      const validationError = validateFile(droppedFile);
      if (validationError) {
        setError(validationError);
      } else {
        setFile(droppedFile);
      }
    }
  }, []);

  const handleFileSelect = useCallback((e) => {
    const selectedFile = e.target.files[0];
    setError(null);
    if (selectedFile) {
      const validationError = validateFile(selectedFile);
      if (validationError) {
        setError(validationError);
      } else {
        setFile(selectedFile);
      }
    }
  }, []);

  const handleRemoveFile = () => {
    setFile(null);
    setError(null);
    setUploadProgress(0);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    // Simulate upload progress
    onLoading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate processing time
    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);
      onLoading(false);
      onAnalyze();
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-['Poppins']">
            Upload Your <span className="gradient-text">Resume</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Upload your resume in PDF or DOCX format and let our AI analyze it for ATS compatibility, 
            skills, and improvement opportunities.
          </p>
        </motion.div>

        {/* Upload Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-8 sm:p-12">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative border-2 border-dashed rounded-2xl p-8 sm:p-12
                transition-all duration-300
                ${isDragging 
                  ? "border-indigo-500 bg-indigo-500/10" 
                  : "border-slate-600 hover:border-slate-500"
                }
                ${file ? "bg-slate-800/50" : ""}
              `}
            >
              <input
                type="file"
                accept=".pdf,.docx,.doc"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              <AnimatePresence mode="wait">
                {!file ? (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{
                        y: isDragging ? -10 : 0,
                        scale: isDragging ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                      className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center"
                    >
                      <Upload className="w-10 h-10 text-indigo-400" />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {isDragging ? "Drop your file here" : "Drag & drop your resume"}
                    </h3>
                    <p className="text-slate-400 mb-4">
                      or click to browse from your computer
                    </p>
                    
                    <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        PDF
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        DOCX
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        DOC
                      </span>
                    </div>
                    
                    <p className="text-xs text-slate-600 mt-4">
                      Maximum file size: 10MB
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="file"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                      <File className="w-10 h-10 text-green-400" />
                    </div>
                    
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-lg font-medium text-white">
                        {file.name}
                      </span>
                    </div>
                    
                    <p className="text-slate-400 text-sm mb-6">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                    {/* Progress bar */}
                    {uploadProgress > 0 && (
                      <div className="max-w-xs mx-auto mb-6">
                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                        <p className="text-sm text-slate-400 mt-2">
                          {uploadProgress < 100 ? "Uploading..." : "Processing..."}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-3">
                      <AnimatedButton
                        variant="outline"
                        size="sm"
                        onClick={handleRemoveFile}
                        icon={X}
                      >
                        Remove
                      </AnimatedButton>
                      <AnimatedButton
                        size="sm"
                        onClick={handleAnalyze}
                        loading={uploadProgress > 0 && uploadProgress < 100}
                      >
                        Analyze Resume
                      </AnimatedButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 grid sm:grid-cols-3 gap-4"
        >
          {[
            { title: "Use standard formats", desc: "PDF or DOCX work best for ATS systems" },
            { title: "Keep it concise", desc: "1-2 pages is the ideal resume length" },
            { title: "Include keywords", desc: "Match skills from the job description" },
          ].map((tip, index) => (
            <div
              key={tip.title}
              className="p-4 rounded-xl bg-slate-800/30 border border-white/5"
            >
              <h4 className="text-sm font-medium text-white mb-1">{tip.title}</h4>
              <p className="text-xs text-slate-400">{tip.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default UploadPage;
