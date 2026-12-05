"use client";

import { useI18n } from "@/lib/i18n/provider";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight } from "@/components/icons";

export default function NotFound() {
  const { dict } = useI18n();
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-extrabold tracking-tight text-brand-600 dark:text-brand-400">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink-900 dark:text-white">
        {dict.pages.notFound.title}
      </h1>
      <p className="mt-2 max-w-md text-ink-600 dark:text-ink-400">
        {dict.pages.notFound.subtitle}
      </p>
      <ButtonLink href="/" className="mt-8">
        {dict.common.backHome}
        <IconArrowRight className="h-4 w-4" />
      </ButtonLink>
    </Container>
  );
}
