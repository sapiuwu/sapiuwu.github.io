"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { IconCheck, IconDownload, IconLock, IconShieldCheck } from "@/components/icons";
import { APP_VERSION, DOWNLOAD_URL } from "@/lib/site";

export default function DownloadPage() {
  const { dict, locale } = useI18n();

  return (
    <>
      <PageHero
        eyebrow={`${locale === "id" ? "Versi" : "Version"} ${APP_VERSION} · Windows`}
        title={dict.pages.download.title}
        subtitle={dict.pages.download.subtitle}
      >
        <ButtonLink href={DOWNLOAD_URL} external size="lg">
          <IconDownload className="h-5 w-5" />
          {dict.common.downloadWindows}
        </ButtonLink>
      </PageHero>

      <Section>
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-ink-200/70 bg-white p-7 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                <IconShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-semibold text-ink-900 dark:text-white">
                {dict.pages.download.requirementsHeading}
              </h2>
            </div>
            <ul className="mt-5 flex flex-col gap-3">
              {dict.pages.download.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-ink-300">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-ink-200/70 bg-white p-7 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                <IconDownload className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-semibold text-ink-900 dark:text-white">
                {dict.pages.download.stepsHeading}
              </h2>
            </div>
            <ol className="mt-5 flex flex-col gap-4">
              {dict.pages.download.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-ink-700 dark:text-ink-300">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-2">
            <div className="flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 p-5 text-sm text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
              <IconLock className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{dict.pages.download.checksumNote}</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
