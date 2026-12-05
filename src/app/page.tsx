"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import {
  FeatureIcon,
  IconArrowRight,
  IconBuilding,
  IconCheck,
  IconDownload,
  IconGraduation,
  IconScale,
  IconServer,
  IconShieldCheck,
  IconSparkles,
  IconUsers,
} from "@/components/icons";
import { DOWNLOAD_URL } from "@/lib/site";
import Link from "next/link";

const audienceIcons = [IconUsers, IconBuilding, IconScale, IconGraduation] as const;
const positioningIcons = [IconServer, IconSparkles, IconScale, IconCheck] as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeatureGrid />
      <HowItWorks />
      <Positioning />
      <Audience />
      <FinalCta />
    </>
  );
}

function Hero() {
  const { dict } = useI18n();
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div
        className="absolute -top-32 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(49,130,255,0.35), transparent 60%), radial-gradient(circle at 70% 60%, rgba(20,184,166,0.3), transparent 60%)",
        }}
      />
      <Container className="flex flex-col items-center pb-16 pt-20 text-center sm:pt-28">
        <div className="animate-fade-up">
          <Badge>
            <IconShieldCheck className="h-3.5 w-3.5" />
            {dict.hero.badge}
          </Badge>
        </div>
        <h1 className="animate-fade-up mt-6 max-w-4xl text-balance text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white">
          {dict.hero.titleLead}{" "}
          <span className="text-gradient">{dict.hero.titleHighlight}</span>{" "}
          {dict.hero.titleTail}
        </h1>
        <p className="animate-fade-up mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-600 dark:text-ink-300">
          {dict.hero.subtitle}
        </p>
        <div className="animate-fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <ButtonLink href={DOWNLOAD_URL} external size="lg">
            <IconDownload className="h-5 w-5" />
            {dict.hero.primaryCta}
          </ButtonLink>
          <ButtonLink href="/features" variant="outline" size="lg">
            {dict.hero.secondaryCta}
            <IconArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
        <p className="mt-5 text-xs text-ink-500 dark:text-ink-400">{dict.hero.note}</p>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {dict.hero.trust.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm font-medium text-ink-600 dark:text-ink-300"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-500/15 text-accent-600 dark:text-accent-400">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Stats() {
  const { dict } = useI18n();
  return (
    <Section className="py-16 sm:py-20">
      <Container>
        <p className="mb-10 text-center text-sm font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
          {dict.stats.heading}
        </p>
        <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {dict.stats.items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-ink-200/70 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block text-3xl font-extrabold tracking-tight text-brand-600 dark:text-brand-400">
                  {item.value}
                </span>
                <span className="mt-2 block text-sm text-ink-600 dark:text-ink-400">
                  {item.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

function FeatureGrid() {
  const { dict } = useI18n();
  return (
    <Section className="border-t border-ink-200/60 bg-ink-50/40 dark:border-white/10 dark:bg-white/[0.02]">
      <Container>
        <SectionHeading
          eyebrow={dict.featuresSection.eyebrow}
          title={dict.featuresSection.heading}
          subtitle={dict.featuresSection.subtitle}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.featureGrid.map((feature) => (
            <article
              key={feature.title}
              className="group relative flex flex-col gap-3 rounded-2xl border border-ink-200/70 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-600/5 dark:border-white/10 dark:bg-white/5 dark:hover:border-brand-400/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-400 dark:group-hover:bg-brand-500 dark:group-hover:text-white">
                <FeatureIcon name={feature.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-base font-semibold text-ink-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            {dict.featuresSection.cta}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}

function HowItWorks() {
  const { dict } = useI18n();
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={dict.howItWorks.eyebrow}
          title={dict.howItWorks.heading}
          subtitle={dict.howItWorks.subtitle}
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {dict.howItWorks.steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-ink-200/70 bg-white p-6 dark:border-white/10 dark:bg-white/5"
            >
              <span className="absolute -top-4 left-6 grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/30">
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink-900 dark:text-white">
                {step.title.replace(/^\d+ · /, "")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function Positioning() {
  const { dict } = useI18n();
  return (
    <Section className="border-t border-ink-200/60 bg-ink-900 text-white dark:border-white/10 dark:bg-black">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow className="text-accent-400">{dict.positioning.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.positioning.heading}
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-ink-300">{dict.positioning.body}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {dict.positioning.points.map((point, i) => {
            const Icon = positioningIcons[i] ?? IconCheck;
            return (
              <li
                key={point.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-500/20 text-accent-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-white">{point.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-300">{point.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

function Audience() {
  const { dict } = useI18n();
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={dict.audience.eyebrow}
          title={dict.audience.heading}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {dict.audience.items.map((item, i) => {
            const Icon = audienceIcons[i] ?? IconUsers;
            return (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-ink-200/70 bg-white p-6 dark:border-white/10 dark:bg-white/5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-400">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function FinalCta() {
  const { dict } = useI18n();
  return (
    <Section className="pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-4xl bg-brand-600 px-6 py-14 text-center sm:px-12">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3), transparent 40%), radial-gradient(circle at 80% 80%, rgba(20,184,166,0.5), transparent 50%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {dict.cta.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-brand-100">
              {dict.cta.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={DOWNLOAD_URL}
                external
                size="lg"
                className="bg-white text-brand-700 hover:bg-brand-50"
              >
                <IconDownload className="h-5 w-5" />
                {dict.cta.button}
              </ButtonLink>
              <ButtonLink
                href="/docs"
                size="lg"
                className="border border-white/40 bg-transparent text-white hover:bg-white/10"
              >
                {dict.cta.secondary}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
