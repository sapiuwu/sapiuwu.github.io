"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { IconCheck, IconLock, IconScale, IconShieldCheck, IconSparkles } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { DOWNLOAD_URL, SITE } from "@/lib/site";

const valueIcons = [IconLock, IconSparkles, IconScale, IconShieldCheck] as const;

export default function AboutPage() {
  const { dict } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.about}
        title={dict.pages.about.title}
        subtitle={dict.pages.about.subtitle}
      />

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-col gap-5 text-pretty leading-relaxed text-ink-700 dark:text-ink-300">
              {dict.pages.about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-ink-200/60 bg-ink-50/40 dark:border-white/10 dark:bg-white/[0.02]">
        <Container>
          <h2 className="text-center text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl dark:text-white">
            {dict.pages.about.valuesHeading}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {dict.pages.about.values.map((value, i) => {
              const Icon = valueIcons[i] ?? IconCheck;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-ink-200/70 bg-white p-6 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
            <ButtonLink href={DOWNLOAD_URL} external>
              {dict.common.downloadWindows}
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              {dict.common.contactUs}
            </ButtonLink>
          </div>
          <p className="mt-6 text-center text-sm text-ink-500 dark:text-ink-400">{SITE.email}</p>
        </Container>
      </Section>
    </>
  );
}
