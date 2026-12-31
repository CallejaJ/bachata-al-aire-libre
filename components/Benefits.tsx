"use client";

import { Heart, Music, Smile, Sun } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

export function Benefits() {
  const { t } = useLanguage();
  const b = t.benefits;
  const benefits = [
    { icon: Heart, ...b.benefit1 },
    { icon: Sun, ...b.benefit2 },
    { icon: Smile, ...b.benefit3 },
    { icon: Music, ...b.benefit4 },
  ];

  return (
    <section id="beneficios" className="bg-primary text-primary-foreground">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto">
          <Image
            src="/images/tableau/bachatamalaga19.webp"
            alt={t.ui.gallery.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="px-4 py-14 md:px-10 lg:max-w-[36rem] lg:py-24">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {b.title}
          </h2>
          <p className="mt-3 text-lg text-white/90">{b.subtitle}</p>
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <Icon className="h-7 w-7 text-[var(--sun)]" />
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-white/90">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
