import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/config/site";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (obj: { id: string; en: string }) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "id",
  toggleLang: () => {},
  t: (obj) => obj.id,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = localStorage.getItem("icarus-lang");
    return (stored as Lang) || "id";
  });

  useEffect(() => {
    localStorage.setItem("icarus-lang", lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  const t = (obj: { id: string; en: string }) => obj[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
