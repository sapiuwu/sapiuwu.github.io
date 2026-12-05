import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/primitives";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-200/60 dark:border-white/10">
      <div className="bg-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <Container className="flex flex-col items-center py-16 text-center sm:py-24">
        {eyebrow ? <Badge>{eyebrow}</Badge> : null}
        <h1 className="animate-fade-up mt-5 max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl dark:text-white">
          {title}
        </h1>
        {subtitle ? (
          <p className="animate-fade-up mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-600 dark:text-ink-300">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
