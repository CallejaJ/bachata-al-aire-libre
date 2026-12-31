"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { setConsent, useConsent, type Consent } from "@/lib/consent";
import { useLanguage } from "./LanguageProvider";
import { Button } from "./ui/button";

const OPEN_EVENT = "open-cookie-settings";

export function CookieSettingsButton({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {t.ui.cookies.manage}
    </button>
  );
}

export function CookieBanner() {
  const { t } = useLanguage();
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (consent !== null && !reopened) return null;

  const choose = (choice: Consent) => {
    setReopened(false);
    setConsent(choice);
  };

  return (
    <section
      aria-labelledby="cookie-title"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-card p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] md:bottom-6 md:left-auto md:right-6 md:max-w-md md:rounded-2xl md:border md:p-5"
    >
      <h2 id="cookie-title" className="font-semibold">
        {t.ui.cookies.title}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {t.ui.cookies.text}{" "}
        <Link href="/cookies" className="text-primary underline">
          {t.ui.cookies.more}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button className="h-11" onClick={() => choose("denied")}>
          {t.ui.cookies.reject}
        </Button>
        <Button className="h-11" onClick={() => choose("granted")}>
          {t.ui.cookies.accept}
        </Button>
      </div>
    </section>
  );
}
