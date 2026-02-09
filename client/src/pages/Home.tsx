import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { UploadZone } from "@/components/UploadZone";
import { AnimeSpinner } from "@/components/AnimeSpinner";
import { useUploadImage, useGenerateWallpaper } from "@/hooks/use-generations";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Download, RefreshCw, Maximize, Smartphone, Image as ImageIcon, Zap, ChevronRight } from "lucide-react";

// Types
type AspectRatio = "9:16" | "9:20" | "1:1" | "16:9";
type Style = "shigen" | "ghibli" | "cyberpunk" | "kawaii" | "watercolor" | "oil";

const styles: { id: Style; labelKey: string; color: string }[] = [
  { id: "shigen", labelKey: "style_shigen", color: "from-pink-500 to-rose-500" },
  { id: "ghibli", labelKey: "style_ghibli", color: "from-green-400 to-emerald-600" },
  { id: "cyberpunk", labelKey: "style_cyberpunk", color: "from-yellow-400 to-orange-500" },
  { id: "kawaii", labelKey: "style_kawaii", color: "from-purple-400 to-pink-400" },
  { id: "watercolor", labelKey: "style_watercolor", color: "from-blue-400 to-indigo-500" },
  { id: "oil", labelKey: "style_oil", color: "from-amber-700 to-yellow-600" },
];

const aspectRatios: { id: AspectRatio; label: string; icon: any }[] = [
  { id: "9:16", label: "Story / iPhone", icon: Smartphone },
  { id: "9:20", label: "Tall Phone", icon: Maximize },
  { id: "1:1", label: "Square", icon: ImageIcon },
];

export default function Home() {
  const { t, dir } = useLanguage();
  const { toast } = useToast();
  
  // State
  const [file, setFile] = useState<File | null>(null);
  const [uploadedImageId, setUploadedImageId] = useState<number | undefined>(undefined);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const [selectedStyle, setSelectedStyle] = useState<Style>("shigen");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [options, setOptions] = useState({
    centerFocus: true,
    autoCrop: true,
    bokeh: false,
  });

  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  // Mutations
  const uploadMutation = useUploadImage();
  const generateMutation = useGenerateWallpaper();

  // Handlers
  const handleFileSelect = async (selectedFile: File) => {
    setFile(selectedFile);
    // Create local preview
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    setGeneratedUrl(null); // Reset generation on new upload

    try {
      const res = await uploadMutation.mutateAsync(selectedFile);
      setUploadedImageId(res.id);
      toast({
        title: "Upload Complete",
        description: "Image uploaded successfully!",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: t("error_upload_failed"),
        variant: "destructive",
      });
      setFile(null);
      setPreviewUrl(null);
    }
  };

  const handleGenerate = async () => {
    if (!uploadedImageId && !file) return;

    try {
      const res = await generateMutation.mutateAsync({
        prompt: `Anime style ${selectedStyle} wallpaper`, // Simplified prompt logic for demo
        style: selectedStyle,
        aspectRatio,
        uploadedImageId,
      });
      setGeneratedUrl(res.imageUrl); // In a real app, this might be a URL returned from backend
      toast({
        title: t("success_generated"),
        className: "bg-green-500 text-white border-none",
      });
    } catch (error) {
      toast({
        title: t("error_generation_failed"),
        variant: "destructive",
      });
    }
  };

  const reset = () => {
    setFile(null);
    setPreviewUrl(null);
    setUploadedImageId(undefined);
    setGeneratedUrl(null);
  };

  return (
    <div className="min-h-screen pb-20 font-sans selection:bg-primary/30">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 tracking-wider">
            {t("subtitle")}
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Controls & Upload */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Upload Section */}
            {!previewUrl ? (
              <UploadZone 
                onFileSelect={handleFileSelect} 
                isUploading={uploadMutation.isPending} 
              />
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-2xl overflow-hidden border border-white/20 group aspect-[3/4] bg-black/50"
              >
                <img 
                  src={previewUrl} 
                  alt="Preview" 
                  className="w-full h-full object-contain" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <button 
                    onClick={reset}
                    className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-medium backdrop-blur-md border border-white/20 transition-all hover:scale-105"
                  >
                    {t("newUpload")}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Controls */}
            <div className={`space-y-8 ${!file ? "opacity-50 pointer-events-none grayscale" : ""}`}>
              
              {/* Aspect Ratio */}
              <div className="glass-panel p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Maximize className="w-5 h-5 text-secondary" />
                  {t("aspectRatio")}
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio.id}
                      onClick={() => setAspectRatio(ratio.id)}
                      className={`
                        flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200
                        ${aspectRatio === ratio.id 
                          ? "bg-primary/20 border-primary text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]" 
                          : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white"
                        }
                      `}
                    >
                      <ratio.icon className="w-6 h-6 mb-2" />
                      <span className="text-xs font-medium">{ratio.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Styles */}
              <div className="glass-panel p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-secondary" />
                  {t("styles")}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {styles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`
                        relative overflow-hidden p-3 rounded-xl border text-left transition-all duration-200 group
                        ${selectedStyle === style.id 
                          ? "border-white/50 shadow-lg" 
                          : "border-white/10 opacity-70 hover:opacity-100 hover:border-white/30"
                        }
                      `}
                    >
                      <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${style.color}`} />
                      <span className={`relative z-10 text-sm font-medium ${selectedStyle === style.id ? "text-white text-glow" : "text-white/80"}`}>
                        {t(style.labelKey as any)}
                      </span>
                      {selectedStyle === style.id && (
                        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-white/0 via-white to-white/0 opacity-50" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="glass-panel p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-secondary" />
                  {t("options")}
                </h3>
                <div className="space-y-3">
                  {[
                    { key: "centerFocus", label: t("centerFocus") },
                    { key: "autoCrop", label: t("autoCrop") },
                    { key: "bokeh", label: t("bokeh") },
                  ].map((opt) => (
                    <label key={opt.key} className="flex items-center justify-between cursor-pointer group">
                      <span className="text-white/80 group-hover:text-white transition-colors">{opt.label}</span>
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="peer sr-only"
                          checked={options[opt.key as keyof typeof options]}
                          onChange={() => setOptions(prev => ({ ...prev, [opt.key]: !prev[opt.key as keyof typeof options] }))}
                        />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <motion.button
                onClick={handleGenerate}
                disabled={generateMutation.isPending || !file}
                className="w-full relative group overflow-hidden rounded-xl p-4 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                
                <div className="relative flex items-center justify-center gap-3 text-white font-bold text-lg">
                  {generateMutation.isPending ? (
                    <span>{t("generating")}</span>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      {t("generate")}
                    </>
                  )}
                </div>
              </motion.button>
              
            </div>
          </div>

          {/* RIGHT COLUMN: Result / Placeholder */}
          <div className="lg:col-span-7 sticky top-24">
            <div className="relative w-full aspect-[9/16] max-h-[85vh] mx-auto bg-black/20 rounded-[2rem] border-8 border-black/40 overflow-hidden shadow-2xl backdrop-blur-sm">
              <AnimatePresence mode="wait">
                {generateMutation.isPending ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/80"
                  >
                    <AnimeSpinner />
                  </motion.div>
                ) : generatedUrl ? (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative w-full h-full group"
                  >
                    {/* Placeholder image for demo - normally this would be generatedUrl */}
                    <img 
                      src="https://images.unsplash.com/photo-1635322966219-b75ed3a90533?q=80&w=3437&auto=format&fit=crop" // Anime-style cyberpunk city
                      alt="Generated Wallpaper"
                      className="w-full h-full object-cover"
                    />
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 gap-4">
                       <motion.button 
                         className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors"
                         whileHover={{ scale: 1.02 }}
                       >
                         <Download className="w-5 h-5" />
                         {t("download")}
                       </motion.button>
                       <div className="flex gap-4">
                         <button 
                           onClick={handleGenerate}
                           className="flex-1 bg-white/10 backdrop-blur-md text-white font-medium py-3 rounded-xl border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                         >
                           <RefreshCw className="w-4 h-4" />
                           {t("regenerate")}
                         </button>
                         <button 
                           onClick={reset}
                           className="flex-1 bg-white/10 backdrop-blur-md text-white font-medium py-3 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
                         >
                           {t("newUpload")}
                         </button>
                       </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    className="absolute inset-0 flex flex-col items-center justify-center text-white/20 p-8 text-center"
                  >
                    <ImageIcon className="w-24 h-24 mb-4 opacity-50" />
                    <p className="font-display text-xl">{t("generate")}</p>
                    <p className="text-sm mt-2 max-w-xs">Upload an image and select a style to create your masterpiece.</p>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-white/10 rounded-tl-3xl" />
                    <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-white/10 rounded-br-3xl" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
