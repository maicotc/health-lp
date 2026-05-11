import {
  Activity,
  ClipboardCheck,
  Dumbbell,
  HeartPulse,
  Stethoscope,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";

const iconMap: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  activity: Activity,
  video: Video,
  "clipboard-check": ClipboardCheck,
  dumbbell: Dumbbell,
};

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Care designed around you"
      subtitle="From a single consultation to long-term follow-up, every service is delivered with the same standard of attention."
      className="bg-gradient-to-b from-white to-brand-50/40"
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {site.services.map((service) => {
          const Icon = iconMap[service.icon] ?? HeartPulse;
          return (
            <li
              key={service.title}
              className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span
                className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"
                aria-hidden
              >
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-semibold text-ink-900">
                {service.title}
              </h3>
              <p className="mt-2 text-ink-700">{service.description}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
