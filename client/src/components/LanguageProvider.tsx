import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ar";

type Translations = {
  title: string;
  subtitle: string;
  uploadTitle: string;
  uploadDesc: string;
  generate: string;
  generating: string;
  download: string;
  regenerate: string;
  newUpload: string;
  styles: string;
  aspectRatio: string;
  options: string;
  centerFocus: string;
  autoCrop: string;
  bokeh: string;
  style_shigen: string;
  style_ghibli: string;
  style_cyberpunk: string;
  style_kawaii: string;
  style_watercolor: string;
  style_oil: string;
  error_file_too_large: string;
  error_upload_failed: string;
  error_generation_failed: string;
  success_generated: string;
};

const dictionary: Record<Language, Translations> = {
  en: {
    title: "The Austrian Painter",
    subtitle: "AI Phone Wallpaper Generator",
    uploadTitle: "Drop your image here",
    uploadDesc: "Support up to 1GB files",
    generate: "Generate Wallpaper",
    generating: "Painting...",
    download: "Download PNG",
    regenerate: "Regenerate",
    newUpload: "New Upload",
    styles: "Art Style",
    aspectRatio: "Aspect Ratio",
    options: "Enhancements",
    centerFocus: "Center Focus",
    autoCrop: "Auto Crop",
    bokeh: "Bokeh Background",
    style_shigen: "Shigen Anime",
    style_ghibli: "Ghibli Studio",
    style_cyberpunk: "Cyberpunk",
    style_kawaii: "Kawaii Pastel",
    style_watercolor: "Watercolor",
    style_oil: "Oil Painting",
    error_file_too_large: "File is too large (Max 1GB)",
    error_upload_failed: "Upload failed. Please try again.",
    error_generation_failed: "Failed to create wallpaper.",
    success_generated: "Wallpaper created successfully!",
  },
  ar: {
    title: "الرسام النمساوي",
    subtitle: "صانع خلفيات الهاتف بالذكاء الاصطناعي",
    uploadTitle: "أسقط صورتك هنا",
    uploadDesc: "ندعم ملفات حتى 1 جيجابايت",
    generate: "إنشاء الخلفية",
    generating: "جاري الرسم...",
    download: "تحميل PNG",
    regenerate: "إعادة الإنشاء",
    newUpload: "تحميل جديد",
    styles: "نمط الرسم",
    aspectRatio: "أبعاد الصورة",
    options: "تحسينات",
    centerFocus: "تركيز بالمنتصف",
    autoCrop: "قص تلقائي",
    bokeh: "خلفية ضبابية (Bokeh)",
    style_shigen: "شيجن أنيمي",
    style_ghibli: "ستوديو جيبلي",
    style_cyberpunk: "سايبر بانك",
    style_kawaii: "كاواي باستيل",
    style_watercolor: "ألوان مائية",
    style_oil: "رسم زيتي",
    error_file_too_large: "الملف كبير جداً (أقصى حد 1 جيجابايت)",
    error_upload_failed: "فشل التحميل. حاول مرة أخرى.",
    error_generation_failed: "فشل إنشاء الخلفية.",
    success_generated: "تم إنشاء الخلفية بنجاح!",
  },
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: keyof Translations) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key: keyof Translations) => dictionary[language][key];
  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
