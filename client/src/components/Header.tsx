import { useLanguage } from "./LanguageProvider";
import { Paintbrush, Globe } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  const { t, toggleLanguage, language } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary blur-lg opacity-40 animate-pulse" />
            <div className="relative p-2 rounded-xl bg-gradient-to-br from-primary to-accent border border-white/20 shadow-lg">
              <Paintbrush className="w-6 h-6 text-white" />
            </div>
            {/* Subtle Austrian Flag Element */}
            <div className="absolute -bottom-1 -right-1 w-4 h-3 flex flex-col rounded overflow-hidden shadow-sm border border-white/10">
              <div className="h-1 bg-[#ED2939]" />
              <div className="h-1 bg-white" />
              <div className="h-1 bg-[#ED2939]" />
            </div>
          </div>
          
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
              {t("title")}
            </h1>
          </div>
        </motion.div>

        <motion.button
          onClick={toggleLanguage}
          className="group relative px-4 py-2 rounded-full overflow-hidden border border-white/10 hover:border-primary/50 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
          <div className="relative flex items-center gap-2 text-sm font-medium">
            <Globe className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
            <span className="font-display">
              {language === "en" ? "عربي" : "English"}
            </span>
          </div>
        </motion.button>
      </div>
    </header>
  );
}
