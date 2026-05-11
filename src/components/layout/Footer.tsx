import { HeartPulse, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-100 bg-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-ink-900">
            <span
              className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white"
              aria-hidden
            >
              <HeartPulse className="h-5 w-5" />
            </span>
            {site.doctor.name}
          </div>
          <p className="mt-3 text-sm text-ink-500">{site.doctor.specialty}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <a className="hover:text-brand-700" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-brand-600" aria-hidden />
              <a href={`tel:${site.contact.phone}`} className="hover:text-brand-700">
                {site.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-brand-600" aria-hidden />
              <a
                href={`mailto:${site.contact.email}`}
                className="hover:text-brand-700"
              >
                {site.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-brand-600" aria-hidden />
              <span>{site.contact.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-900">Follow</h4>
          <ul className="mt-3 flex gap-3">
            <li>
              <a
                href={site.social.instagram}
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-brand-50 hover:text-brand-700"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </li>
            <li>
              <a
                href={site.social.linkedin}
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-brand-50 hover:text-brand-700"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ink-100">
        <Container className="flex flex-col items-start justify-between gap-2 py-5 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>
            © {year} {site.doctor.name}. All rights reserved.
          </p>
          <p>
            This site is for informational purposes only and does not replace
            professional medical advice.
          </p>
        </Container>
      </div>
    </footer>
  );
}
