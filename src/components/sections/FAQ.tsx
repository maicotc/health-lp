import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";

export function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions"
      subtitle="If you don't find your answer here, reach out — we're happy to help."
    >
      <ul className="mx-auto max-w-3xl space-y-3">
        {site.faq.map((item) => (
          <li
            key={item.question}
            className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft"
          >
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-ink-900 marker:hidden">
                {item.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-brand-600 transition group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="px-6 pb-6 text-ink-700">{item.answer}</div>
            </details>
          </li>
        ))}
      </ul>
    </Section>
  );
}
