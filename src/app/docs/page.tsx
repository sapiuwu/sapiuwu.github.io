"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { IconArrowRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { DOWNLOAD_URL } from "@/lib/site";

export default function DocsPage() {
  const { dict } = useI18n();

  const sections = [
    { id: "install", title: dict.docs.sidebar.install, body: dict.docs.install.body },
    { id: "scanning", title: dict.docs.sidebar.scanning, body: dict.docs.scanning.body },
    {
      id: "signatures",
      title: dict.docs.sidebar.signatures,
      body: dict.docs.signatures.body,
    },
    { id: "build", title: dict.docs.sidebar.build, body: dict.docs.build.body },
  ];

  return (
    <>
      <PageHero
        eyebrow={dict.nav.docs}
        title={dict.pages.docs.title}
        subtitle={dict.pages.docs.subtitle}
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-ink-400">
              {dict.docs.sidebar.gettingStarted}
            </p>
            <nav className="mt-4 flex flex-col gap-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {s.title}
                </a>
              ))}
              <a
                href="#faq"
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {dict.docs.sidebar.faq}
              </a>
            </nav>
          </aside>

          <div className="max-w-2xl">
            <div className="flex flex-col gap-12">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <h2 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white">
                    {s.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ink-600 dark:text-ink-300">{s.body}</p>
                </section>
              ))}
            </div>

            <section id="faq" className="mt-14 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white">
                {dict.docs.sidebar.faq}
              </h2>
              <div className="mt-6 divide-y divide-ink-200/70 overflow-hidden rounded-2xl border border-ink-200/70 dark:divide-white/10 dark:border-white/10">
                {dict.docs.faq.map((item) => (
                  <details key={item.q} className="group bg-white dark:bg-white/5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-ink-900 dark:text-white">
                      {item.q}
                      <IconArrowRight className="h-4 w-4 shrink-0 rotate-90 text-ink-400 transition-transform group-open:-rotate-90" />
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-12 rounded-2xl border border-ink-200/70 bg-ink-50/60 p-6 dark:border-white/10 dark:bg-white/5">
              <h3 className="text-base font-semibold text-ink-900 dark:text-white">
                {dict.pages.download.title}
              </h3>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
                {dict.pages.download.subtitle}
              </p>
              <ButtonLink href={DOWNLOAD_URL} external className="mt-4">
                {dict.common.downloadWindows}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
