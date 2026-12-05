"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { FeatureIcon, IconCheck } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { DOWNLOAD_URL } from "@/lib/site";

export default function FeaturesPage() {
  const { dict } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={dict.featuresSection.eyebrow}
        title={dict.pages.features.title}
        subtitle={dict.pages.features.subtitle}
      />

      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dict.featureGrid.map((feature) => (
              <article
                key={feature.title}
                className="group flex flex-col gap-3 rounded-2xl border border-ink-200/70 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-600/5 dark:border-white/10 dark:bg-white/5 dark:hover:border-brand-400/40"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-400 dark:group-hover:bg-brand-500 dark:group-hover:text-white">
                  <FeatureIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <h2 className="text-base font-semibold text-ink-900 dark:text-white">
                  {feature.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-ink-200/60 bg-ink-50/40 dark:border-white/10 dark:bg-white/[0.02]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl dark:text-white">
              {dict.howItWorks.heading}
            </h2>
            <p className="mt-3 text-ink-600 dark:text-ink-400">{dict.howItWorks.subtitle}</p>
            <ul className="mt-10 grid gap-4 text-left sm:grid-cols-3">
              {dict.howItWorks.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-ink-200/70 bg-white p-5 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-ink-900 dark:text-white">
                    {step.title.replace(/^\d+ · /, "")}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-600 dark:text-ink-400">
                    {step.description}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={DOWNLOAD_URL} external>
                {dict.common.downloadWindows}
              </ButtonLink>
              <ButtonLink href="/pricing" variant="outline">
                {dict.nav.pricing}
              </ButtonLink>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
              <IconCheck className="h-3.5 w-3.5 text-accent-500" />
              {dict.hero.note}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
