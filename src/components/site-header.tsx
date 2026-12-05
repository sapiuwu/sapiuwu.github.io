"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { IconClose, IconDownload, IconGlobe, IconLogo, IconMenu } from "@/components/icons";
import { useI18n } from "@/lib/i18n/provider";
import { localeShort, type Locale } from "@/lib/i18n/config";
import { DOWNLOAD_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { dict, locale, setLocale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links: { href: string; label: string }[] = [
    { href: "/", label: dict.nav.home },
    { href: "/features", label: dict.nav.features },
    { href: "/pricing", label: dict.nav.pricing },
    { href: "/download", label: dict.nav.download },
    { href: "/docs", label: dict.nav.docs },
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-200",
        scrolled
          ? "border-ink-200/60 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/80"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="EOS Antivirus">
          <IconLogo className="h-8 w-8" />
          <span className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
            EOS<span className="text-brand-600 dark:text-brand-400"> Antivirus</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                  : "text-ink-600 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} setLocale={setLocale} />
          <ButtonLink
            href={DOWNLOAD_URL}
            external
            size="sm"
            className="hidden sm:inline-flex"
          >
            <IconDownload className="h-4 w-4" />
            {dict.common.download}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-700 hover:bg-ink-100 lg:hidden dark:text-ink-200 dark:hover:bg-white/10"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-ink-200/60 bg-white lg:hidden dark:border-white/10 dark:bg-ink-950">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium",
                  isActive(link.href)
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                    : "text-ink-700 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/10",
                )}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href={DOWNLOAD_URL} external className="mt-2">
              <IconDownload className="h-4 w-4" />
              {dict.common.downloadWindows}
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

function LanguageSwitcher({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
}) {
  return (
    <div className="relative flex items-center rounded-full border border-ink-200/70 bg-white/60 p-0.5 text-xs font-semibold dark:border-white/15 dark:bg-white/5">
      <IconGlobe className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-ink-400" aria-hidden />
      {(["id", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={cn(
            "rounded-full px-2 py-1 transition-colors",
            locale === code
              ? "bg-brand-600 text-white"
              : "text-ink-500 hover:text-ink-800 dark:text-ink-300 dark:hover:text-white",
          )}
        >
          {localeShort[code]}
        </button>
      ))}
    </div>
  );
}
