import {
  BookOpenCheck,
  CalendarClock,
  MessageSquareHeart,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";

const iconMap: Record<string, LucideIcon> = {
  "book-open-check": BookOpenCheck,
  "message-square-heart": MessageSquareHeart,
  "calendar-clock": CalendarClock,
  "shield-check": ShieldCheck,
};

export function WhyChoose() {
  const { whyChoose } = site;

  return (
    <Section
      id="why"
      eyebrow="Why patients choose this practice"
      title={whyChoose.title}
      subtitle={whyChoose.subtitle}
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {whyChoose.items.map((item) => {
          const Icon = iconMap[item.icon] ?? ShieldCheck;
          return (
            <li
              key={item.title}
              className="flex gap-5 rounded-2xl border border-ink-100 bg-white p-6 shadow-soft"
            >
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mint-100 text-mint-500"
                aria-hidden
              >
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-ink-700">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
