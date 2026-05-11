import { Award } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";

export function About() {
  const { about } = site;

  return (
    <Section id="about" eyebrow="About" title={about.title}>
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-ink-700 lg:col-span-3">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <ul className="space-y-3 lg:col-span-2">
          {about.badges.map((badge) => (
            <li
              key={badge}
              className="flex items-center gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3 shadow-soft"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600"
                aria-hidden
              >
                <Award className="h-5 w-5" />
              </span>
              <span className="font-medium text-ink-900">{badge}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
