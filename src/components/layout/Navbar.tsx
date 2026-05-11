import { useEffect, useState } from "react";
import { Menu, X, HeartPulse } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition",
        scrolled
          ? "border-b border-ink-100/80 bg-white/85 backdrop-blur"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 font-bold text-ink-900"
          aria-label={`${site.doctor.name} — home`}
        >
          <span
            className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white"
            aria-hidden
          >
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">{site.doctor.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm font-medium text-ink-700">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition hover:text-brand-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <Button as="a" href={site.contact.bookingUrl} size="md">
            Book a visit
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-ink-700 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-ink-100 bg-white md:hidden">
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={close}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-ink-900 hover:bg-brand-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <Button
                  as="a"
                  href={site.contact.bookingUrl}
                  size="md"
                  className="w-full"
                  onClick={close}
                >
                  Book a visit
                </Button>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
