import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Container({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...rest}>
      {children}
    </div>
  );
}

export function Section({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn("py-20 sm:py-28", className)} {...rest}>
      {children}
    </section>
  );
}
