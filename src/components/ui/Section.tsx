import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  align?: "left" | "center";
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  align = "left",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-20 sm:py-24 lg:py-28", className)}
      {...props}
    >
      <Container>
        {(eyebrow || title || subtitle) && (
          <header
            className={cn(
              "mb-12 max-w-2xl",
              align === "center" && "mx-auto text-center",
            )}
          >
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold tracking-wider text-brand-600 uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-bold text-ink-900 sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-lg text-ink-700">{subtitle}</p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
