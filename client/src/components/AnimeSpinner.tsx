import { motion } from "framer-motion";

export function AnimeSpinner() {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4">
      <div className="relative w-24 h-24">
        {/* Outer Ring */}
        <motion.div
          className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        {/* Middle Ring */}
        <motion.div
          className="absolute inset-2 border-4 border-transparent border-t-secondary rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner Core */}
        <motion.div
          className="absolute inset-8 bg-gradient-to-br from-primary to-accent rounded-full shadow-[0_0_15px_rgba(236,72,153,0.5)]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <motion.p 
        className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-pulse"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Loading...
      </motion.p>
    </div>
  );
}
