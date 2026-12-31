"use client";

import { usePathname, useRouter } from "next/navigation";
import { LANGS, withLang, type Lang } from "@/lib/lang";
import { useLanguage } from "./LanguageProvider";

const NAMES: Record<Lang, string> = {
  es: "Español",
  en: "English",
  de: "Deutsch",
  fr: "Français",
};

export function LanguageSelector({ onSelect }: { onSelect?: () => void }) {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const select = (lang: Lang) => {
    setLanguage(lang);
    // El contenido del blog depende de la URL.
    if (pathname.startsWith("/blog")) router.push(withLang(pathname, lang));
    onSelect?.();
  };

  return (
    <div className="flex w-fit rounded-lg bg-white/10 p-1">
      {LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-label={NAMES[lang]}
          aria-pressed={language === lang}
          onClick={() => select(lang)}
          className={`min-h-9 min-w-10 rounded-md px-2 text-xs font-semibold transition-colors lg:min-h-8 lg:min-w-9 ${
            language === lang
              ? "bg-white text-[var(--night)]"
              : "text-white hover:bg-white/15"
          }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
