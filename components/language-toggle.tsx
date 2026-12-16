"use client";

import * as React from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const id = window.requestAnimationFrame(() => setHydrated(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const activeLang = hydrated ? lang : "fr";

  return (
    <div className="inline-flex items-center rounded-md border p-0.5 text-xs">
      <Button
        type="button"
        variant={activeLang === "fr" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLang("fr")}
        className={`h-7 px-2 text-xs ${
          activeLang === "fr"
            ? "bg-[#0066CC] text-white hover:bg-[#0052A3]"
            : ""
        }`}
      >
        FR
      </Button>
      <Button
        type="button"
        variant={activeLang === "en" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLang("en")}
        className={`h-7 px-2 text-xs ${
          activeLang === "en"
            ? "bg-[#0066CC] text-white hover:bg-[#0052A3]"
            : ""
        }`}
      >
        EN
      </Button>
    </div>
  );
}
