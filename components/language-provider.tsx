"use client";

import * as React from "react";
import { translations, type Lang } from "@/lib/translations";

const STORAGE_KEY = "badoc-lang";
const EVENT_NAME = "badoc-lang-change";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof translations)["fr"] | (typeof translations)["en"];
};

const LanguageContext = React.createContext<LanguageContextValue>({
  lang: "fr",
  setLang: () => {},
  t: translations.fr,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("fr");

  React.useEffect(() => {
    const sync = () => {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      setLangState(saved === "en" ? "en" : "fr");
    };

    const id = window.requestAnimationFrame(sync);
    window.addEventListener("storage", sync);
    window.addEventListener(EVENT_NAME, sync);

    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("storage", sync);
      window.removeEventListener(EVENT_NAME, sync);
    };
  }, []);

  const setLang = React.useCallback((next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setLangState(next);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  const value = React.useMemo(
    () => ({ lang, setLang, t: translations[lang] }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return React.useContext(LanguageContext);
}
