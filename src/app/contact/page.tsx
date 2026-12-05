"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { IconCheck, IconEmail, IconServer, IconUsers } from "@/components/icons";
import { SITE } from "@/lib/site";

export default function ContactPage() {
  const { dict } = useI18n();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <>
      <PageHero
        eyebrow={dict.nav.contact}
        title={dict.pages.contact.title}
        subtitle={dict.pages.contact.subtitle}
      />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <ContactCard
              icon={<IconEmail className="h-5 w-5" />}
              label={dict.pages.contact.emailLabel}
              value={SITE.email}
              href={`mailto:${SITE.email}`}
            />
            <ContactCard
              icon={<IconUsers className="h-5 w-5" />}
              label={dict.pages.contact.salesLabel}
              value={`sales@${SITE.email.split("@")[1]}`}
              href={`mailto:sales@${SITE.email.split("@")[1]}`}
            />
            <ContactCard
              icon={<IconServer className="h-5 w-5" />}
              label={dict.pages.contact.supportLabel}
              value={`support@${SITE.email.split("@")[1]}`}
              href={`mailto:support@${SITE.email.split("@")[1]}`}
            />
          </div>

          <div className="rounded-3xl border border-ink-200/70 bg-white p-7 dark:border-white/10 dark:bg-white/5">
            <h2 className="text-lg font-semibold text-ink-900 dark:text-white">
              {dict.pages.contact.formHeading}
            </h2>
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={dict.pages.contact.fields.name}
                  name="name"
                  placeholder={dict.pages.contact.placeholders.name}
                  required
                />
                <Field
                  label={dict.pages.contact.fields.email}
                  name="email"
                  type="email"
                  placeholder={dict.pages.contact.placeholders.email}
                  required
                />
              </div>
              <Field
                label={dict.pages.contact.fields.company}
                name="company"
                placeholder={dict.pages.contact.placeholders.company}
              />
              <Field
                label={dict.pages.contact.fields.message}
                name="message"
                placeholder={dict.pages.contact.placeholders.message}
                required
                textarea
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit">{dict.pages.contact.fields.submit}</Button>
                {sent ? (
                  <span className="flex items-center gap-1.5 text-sm font-medium text-accent-600 dark:text-accent-400">
                    <IconCheck className="h-4 w-4" />
                    OK
                  </span>
                ) : null}
              </div>
              <p className="text-xs text-ink-500 dark:text-ink-400">{dict.pages.contact.note}</p>
            </form>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-4 rounded-2xl border border-ink-200/70 bg-white p-5 transition-colors hover:border-brand-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-brand-400/40"
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
          {label}
        </p>
        <p className="text-sm font-semibold text-ink-900 dark:text-white">{value}</p>
      </div>
    </a>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const cls =
    "mt-1.5 w-full rounded-xl border border-ink-200/80 bg-white px-3.5 py-2.5 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/15 dark:bg-ink-900 dark:text-white";
  return (
    <label className="block text-sm font-medium text-ink-700 dark:text-ink-300">
      {label}
      {textarea ? (
        <textarea name={name} placeholder={placeholder} required={required} rows={5} className={cls} />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          className={cls}
        />
      )}
    </label>
  );
}
