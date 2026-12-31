"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

interface ShareButtonProps {
  title: string;
  excerpt: string;
}

export function ShareButton({ title, excerpt }: ShareButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: title,
          text: excerpt,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing:", error));
    } else {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => setCopied(true))
        .catch((error) => console.error("Error copying link:", error));
    }
  };

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-card transition-colors text-sm"
    >
      <Share2 className="h-4 w-4" />
      <span aria-live="polite">
        {copied ? t.ui.share.copied : t.ui.share.label}
      </span>
    </button>
  );
}
