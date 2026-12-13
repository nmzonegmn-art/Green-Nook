import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "greennook-lang";
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("th");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "th" || saved === "en") setLang(saved);
    } catch {
      /* ignore unreadable storage */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const change = (next) => {
      setLang(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore unwritable storage */
      }
    };
    // pick("ไทย", "English") — or pick({ th, en }) for data objects
    const pick = (th, en) => {
      if (th && typeof th === "object" && "th" in th) return th[lang] ?? th.th;
      return lang === "en" ? (en ?? th) : th;
    };
    return { lang, setLang: change, pick, isEn: lang === "en" };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}