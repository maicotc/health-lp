import { ArrowRight, BadgeCheck, Stethoscope } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export function Hero() {
  const { hero, doctor } = site;

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wider text-brand-700 uppercase">
            <Stethoscope className="h-3.5 w-3.5" aria-hidden />
            {hero.eyebrow}
          </p>

          <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-lg text-ink-700">{hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="a" href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button
              as="a"
              href={hero.secondaryCta.href}
              size="lg"
              variant="secondary"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-700">
            {hero.highlights.map((h) => (
              <li key={h} className="inline-flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-mint-500" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <HeroCard name={doctor.name} specialty={doctor.specialty} credentials={doctor.credentials} />
        </div>
      </Container>
    </section>
  );
}

function HeroCard({
  name,
  specialty,
  credentials,
}: {
  name: string;
  specialty: string;
  credentials: string;
}) {
  const initials = name
    .replace(/^Dr\.?\s+/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="relative">
      <div
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-100/70 via-mint-100/60 to-white blur-2xl"
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-2xl border border-ink-100 bg-white p-8 shadow-lift">
        <div className="flex items-center gap-4">
          <div
            className="grid h-20 w-20 place-items-center rounded-2xl bg-brand-600 text-2xl font-bold text-white"
            aria-hidden
          >
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-700">{specialty}</p>
            <p className="text-xl font-bold text-ink-900">{name}</p>
            <p className="text-sm text-ink-500">{credentials}</p>
          </div>
        </div>

        <div className="my-8 h-px bg-ink-100" />

        <dl className="grid grid-cols-3 gap-4 text-center">
          <Stat label="Years" value="12+" />
          <Stat label="Patients" value="3.5k" />
          <Stat label="Rating" value="4.9★" />
        </dl>

        <p className="mt-8 rounded-xl bg-brand-50 p-4 text-sm text-brand-800">
          “{site.doctor.tagline}”
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs tracking-wider text-ink-500 uppercase">{label}</dt>
      <dd className="mt-1 text-xl font-bold text-ink-900">{value}</dd>
    </div>
  );
}
