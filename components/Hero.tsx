"use client";

import { MapPin, Tag, Users } from "lucide-react";
import { getImageProps } from "next/image";
import { useState, useSyncExternalStore } from "react";
import { useLanguage } from "./LanguageProvider";

// Imágenes de portada (en /public). Desktop = horizontales, móvil = verticales.
const HERO_DESKTOP = ["/hero.webp", "/hero2.webp", "/hero3.webp"];
const HERO_MOBILE = ["/hero-v1.webp", "/hero-v2.webp", "/hero-v3.webp"];

// La imagen se sortea solo en el cliente para no desajustar la hidratación.
let picked: number | null = null;
const pickHero = () =>
  (picked ??= Math.floor(Math.random() * HERO_DESKTOP.length));
const noop = () => () => {};

/** Una sola descarga: el navegador elige la versión vertical u horizontal. */
function HeroImage({ index }: { index: number }) {
  const [loaded, setLoaded] = useState(false);
  const common = { alt: "", sizes: "100vw", quality: 85 };
  const { props: desktop } = getImageProps({
    ...common,
    src: HERO_DESKTOP[index],
    width: 1920,
    height: 1072,
  });
  const {
    props: { srcSet, ...mobile },
  } = getImageProps({
    ...common,
    src: HERO_MOBILE[index],
    width: 1072,
    height: 1920,
  });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
      <source srcSet={srcSet} sizes="100vw" />
      <img
        {...mobile}
        alt=""
        loading="eager"
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </picture>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const index = useSyncExternalStore(noop, pickHero, () => null);

  const facts = [
    { icon: Tag, label: t.ui.hero.price },
    { icon: MapPin, label: t.ui.hero.place },
    { icon: Users, label: t.ui.hero.levels },
  ];

  return (
    <section className="relative flex min-h-[min(100svh,860px)] flex-col justify-end overflow-hidden bg-[var(--night)] px-4 text-white md:px-6">
      {index !== null && <HeroImage index={index} />}
      {/* Oscurece solo la zona del texto, sin teñir la foto */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--night)] via-[var(--night)]/65 via-40% to-transparent to-75%" />

      <div className="relative mx-auto w-full max-w-6xl pb-8 pt-40 md:pb-12">
        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          {t.hero.metaTitle}
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-lg text-white/95 md:text-xl">
          {t.hero.subtitle}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#pricing"
            className="rounded-lg bg-[var(--sun)] px-6 py-3.5 font-semibold text-[var(--night)] transition-colors hover:bg-[var(--sun-hover)]"
          >
            {t.hero.cta}
          </a>
          <a
            href="#como-funciona"
            className="rounded-lg border border-white/60 px-6 py-3.5 font-semibold transition-colors hover:bg-white/10"
          >
            {t.ui.hero.secondary}
          </a>
        </div>
        <ul className="mt-8 flex flex-col gap-x-8 gap-y-2 border-t border-white/25 pt-5 text-sm md:flex-row md:text-base">
          {facts.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="h-4 w-4 shrink-0 text-[var(--sun)]" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
