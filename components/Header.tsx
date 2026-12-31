"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { withLang } from "@/lib/lang";
import { useLanguage } from "./LanguageProvider";
import { LanguageSelector } from "./LanguageSelector";

export function Header() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const links = [
    { label: t.ui.nav.how, href: "/#como-funciona" },
    { label: t.ui.nav.benefits, href: "/#beneficios" },
    { label: t.ui.nav.pricing, href: "/#pricing" },
    { label: t.footer.blog, href: withLang("/blog", language) },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[var(--night)] px-4 text-white md:px-6">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
        <Link
          href="/"
          onClick={close}
          aria-label={t.ui.nav.home}
          className="flex items-center gap-2.5"
        >
          <Image
            src="/logo/logo-trans.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 brightness-0 invert"
          />
          <span className="font-bold">Carlos Yépez</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSelector />
          <Link
            href="/#pricing"
            className="rounded-lg bg-[var(--sun)] px-4 py-2 text-sm font-semibold text-[var(--night)] transition-colors hover:bg-[var(--sun-hover)]"
          >
            {t.hero.cta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t.ui.nav.menu}
          aria-expanded={isOpen}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <nav
          data-mobile-menu
          className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto overscroll-contain border-t border-white/15 bg-[var(--night)] px-4 pb-6 pt-2 md:px-6 lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="border-b border-white/10 py-4 text-xl font-semibold"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-auto space-y-5 pt-8">
            <LanguageSelector onSelect={close} />
            <Link
              href="/#pricing"
              onClick={close}
              className="block rounded-lg bg-[var(--sun)] px-6 py-4 text-center text-lg font-semibold text-[var(--night)]"
            >
              {t.hero.cta}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
