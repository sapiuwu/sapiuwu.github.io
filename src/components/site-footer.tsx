"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { IconLogo } from "@/components/icons";
import { useI18n } from "@/lib/i18n/provider";
import { DOWNLOAD_URL, SITE } from "@/lib/site";

export function SiteFooter() {
  const { dict, locale } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200/60 bg-ink-50/60 dark:border-white/10 dark:bg-ink-950">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <IconLogo className="h-8 w-8" />
              <span className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
                EOS<span className="text-brand-600 dark:text-brand-400"> Antivirus</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
              {dict.footer.tagline}
            </p>
            <p className="mt-4 text-xs text-ink-500 dark:text-ink-500">{dict.footer.builtNote}</p>
          </div>

          <FooterColumn title={dict.footer.product}>
            <FooterLink href="/features">{dict.nav.features}</FooterLink>
            <FooterLink href="/pricing">{dict.nav.pricing}</FooterLink>
            <FooterLink href="/download">{dict.nav.download}</FooterLink>
          </FooterColumn>

          <FooterColumn title={dict.footer.resources}>
            <FooterLink href="/docs">{dict.nav.docs}</FooterLink>
            <FooterLink href="/docs#faq">FAQ</FooterLink>
            <FooterLink href={DOWNLOAD_URL} external>
              {dict.common.download}
            </FooterLink>
          </FooterColumn>

          <FooterColumn title={dict.footer.company}>
            <FooterLink href="/about">{dict.nav.about}</FooterLink>
            <FooterLink href="/contact">{dict.nav.contact}</FooterLink>
            <FooterLink href={`mailto:${SITE.email}`}>{SITE.email}</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-200/60 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center dark:border-white/10 dark:text-ink-500">
          <p>
            © {year} {SITE.name}. {dict.footer.rights}
          </p>
          <div className="flex gap-4">
            <Link href="/docs" className="hover:text-ink-800 dark:hover:text-ink-200">
              {dict.footer.license}
            </Link>
            <span className="text-ink-400">{locale === "id" ? "Indonesia" : "English"}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink-900 dark:text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    "text-sm text-ink-600 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-300";
  if (external || href.startsWith("mailto:")) {
    return (
      <li>
        <a
          href={href}
          className={className}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      </li>
    );
  }
  return (
    <li>
      <Link href={href} className={className}>
        {children}
      </Link>
    </li>
  );
}
