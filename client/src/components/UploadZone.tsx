import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileType, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
}

export function UploadZone({ onFileSelect, isUploading }: UploadZoneProps) {
  const { t } = useLanguage();
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      // 1GB check (also checked on backend, but good UX to check here)
      if (file.size > 1024 * 1024 * 1024) {
        setError(t("error_file_too_large"));
        return;
      }
      onFileSelect(file);
    }
  }, [onFileSelect, t]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
    disabled: isUploading
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          relative group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-300
          ${isDragActive 
            ? "border-primary bg-primary/5 scale-[1.02]" 
            : "border-white/20 bg-white/5 hover:border-primary/50 hover:bg-white/10"
          }
          ${isUploading ? "opacity-50 cursor-wait" : ""}
        `}
      >
        <input {...getInputProps()} />
        
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ 
               backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", 
               backgroundSize: "20px 20px" 
             }} 
        />

        <div className="flex flex-col items-center justify-center p-12 text-center relative z-10 min-h-[300px]">
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
            <div className="relative p-6 bg-gradient-to-br from-background to-background/50 rounded-2xl border border-white/10 shadow-xl group-hover:scale-110 transition-transform duration-300">
              <Upload className={`w-10 h-10 ${isDragActive ? "text-primary" : "text-secondary"}`} />
            </div>
          </div>
          
          <h3 className="text-xl font-bold font-display mb-2 text-white group-hover:text-primary transition-colors">
            {isDragActive ? "Drop it like it's hot!" : t("uploadTitle")}
          </h3>
          
          <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-4">
            {t("uploadDesc")}
          </p>

          <div className="flex items-center gap-2 text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <FileType className="w-3 h-3" />
            <span>JPG, PNG, WEBP</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
