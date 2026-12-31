"use client";

import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  const { t } = useLanguage();
  const { step1, step2, step3 } = t.howItWorks;

  return (
    <section id="como-funciona" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title={t.howItWorks.title}
          subtitle={t.howItWorks.subtitle}
        />
        <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
          {[step1, step2, step3].map((step, index) => (
            <li
              key={step.title}
              className="flex gap-5 border-t-2 border-primary pt-5 md:block"
            >
              <span className="w-9 shrink-0 text-5xl font-bold leading-none text-primary">
                {index + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-lg font-semibold">{t.howItWorks.cta}</p>
      </div>
    </section>
  );
}
