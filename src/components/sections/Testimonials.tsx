import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What patients are saying"
      subtitle="Real feedback from people who chose to make their heart health a priority."
      className="bg-gradient-to-b from-brand-50/40 to-white"
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {site.testimonials.map((t) => (
          <li
            key={t.author}
            className="flex flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-soft"
          >
            <Quote className="h-6 w-6 text-brand-300" aria-hidden />
            <blockquote className="mt-4 grow text-ink-900">
              <p className="leading-relaxed">“{t.quote}”</p>
            </blockquote>
            <footer className="mt-6 text-sm">
              <p className="font-semibold text-ink-900">{t.author}</p>
              <p className="text-ink-500">{t.context}</p>
            </footer>
          </li>
        ))}
      </ul>
    </Section>
  );
}
