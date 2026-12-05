"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { IconCheck } from "@/components/icons";
import { DOWNLOAD_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const { dict, locale } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.pricing}
        title={dict.pages.pricing.title}
        subtitle={dict.pages.pricing.subtitle}
      />

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {dict.pricing.plans.map((plan, index) => (
              <div
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-3xl border p-7",
                  plan.highlighted
                    ? "border-brand-500 bg-brand-600 text-white shadow-xl shadow-brand-600/20 lg:-translate-y-2"
                    : "border-ink-200/70 bg-white dark:border-white/10 dark:bg-white/5",
                )}
              >
                {plan.highlighted ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    {locale === "id" ? "Populer" : "Popular"}
                  </span>
                ) : null}
                <h2
                  className={cn(
                    "text-lg font-semibold",
                    plan.highlighted ? "text-white" : "text-ink-900 dark:text-white",
                  )}
                >
                  {plan.name}
                </h2>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    plan.highlighted ? "text-brand-100" : "text-ink-500 dark:text-ink-400",
                  )}
                >
                  {plan.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span
                    className={cn(
                      "text-3xl font-extrabold tracking-tight",
                      plan.highlighted ? "text-white" : "text-ink-900 dark:text-white",
                    )}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      plan.highlighted ? "text-brand-100" : "text-ink-500 dark:text-ink-400",
                    )}
                  >
                    / {plan.period}
                  </span>
                </div>
                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <IconCheck
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          plan.highlighted ? "text-accent-300" : "text-accent-500",
                        )}
                      />
                      <span
                        className={
                          plan.highlighted
                            ? "text-brand-50"
                            : "text-ink-700 dark:text-ink-300"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  {index === 0 ? (
                    <ButtonLink
                      href={DOWNLOAD_URL}
                      external
                      className="w-full"
                      variant={plan.highlighted ? "primary" : "outline"}
                    >
                      {plan.cta}
                    </ButtonLink>
                  ) : (
                    <ButtonLink
                      href="/contact"
                      className="w-full"
                      variant={plan.highlighted ? "secondary" : "outline"}
                    >
                      {plan.cta}
                    </ButtonLink>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-ink-500 dark:text-ink-400">
            {dict.pricing.footnote}
          </p>
        </Container>
      </Section>
    </>
  );
}
