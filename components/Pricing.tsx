"use client";

import { Check } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";

const WHATSAPP = "https://wa.me/34698501676?text=";

export function Pricing() {
  const { t } = useLanguage();
  const p = t.pricing;

  const plans = [
    {
      name: p.individual,
      price: "10 €",
      note: t.ui.pricing.perPerson,
      highlight: p.freePartner,
      features: p.features,
      message: "Hola Carlos, me interesa el taller-clase grupal de bachata",
      featured: true,
    },
    {
      name: p.private,
      price: "25 €",
      note: p.privateDesc,
      highlight: p.privatePromo,
      features: p.privateFeatures,
      message: "Hola Carlos, me interesa la clase privada de bachata",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={p.title} subtitle={p.subtitle} />
        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl p-6 md:p-9 ${
                plan.featured
                  ? "bg-[var(--night)] text-white"
                  : "border border-border bg-card"
              }`}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-4 text-6xl font-bold tracking-tight">
                {plan.price}
              </p>
              <p
                className={`mt-2 ${
                  plan.featured ? "text-white/85" : "text-muted-foreground"
                }`}
              >
                {plan.note}
              </p>
              <p
                className={`mt-6 rounded-lg px-4 py-3 font-semibold ${
                  plan.featured
                    ? "bg-white/10 text-[var(--sun)]"
                    : "bg-primary/10 text-primary"
                }`}
              >
                {plan.highlight}
              </p>
              <ul className="mb-8 mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        plan.featured ? "text-[var(--sun)]" : "text-primary"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={`${WHATSAPP}${encodeURIComponent(plan.message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto rounded-lg px-6 py-4 text-center text-lg font-semibold transition-colors ${
                  plan.featured
                    ? "bg-[var(--sun)] text-[var(--night)] hover:bg-[var(--sun-hover)]"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-5 text-muted-foreground">{t.ui.pricing.noCommitment}</p>
      </div>
    </section>
  );
}
