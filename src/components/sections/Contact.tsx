import { useState, type FormEvent, type ReactNode } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Wire to a real backend (e.g. Formspree, Resend, custom API) when ready.
    setSubmitted(true);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Book a consultation"
      subtitle="Send a message and the office will get back to you within one business day."
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <aside className="space-y-4 lg:col-span-2">
          <ContactRow icon={<Phone className="h-5 w-5" />} label="Phone">
            <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
          </ContactRow>
          <ContactRow icon={<Mail className="h-5 w-5" />} label="Email">
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </ContactRow>
          <ContactRow icon={<MapPin className="h-5 w-5" />} label="Office">
            {site.contact.address}
          </ContactRow>

          <div className="mt-6 rounded-2xl bg-brand-600 p-6 text-white shadow-lift">
            <p className="text-sm/relaxed text-brand-50">
              Our team is committed to responding to every inquiry promptly and
              confidentially. Urgent symptoms? Please call emergency services.
            </p>
          </div>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-ink-100 bg-white p-7 shadow-soft lg:col-span-3"
          aria-label="Appointment request form"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2
                className="h-12 w-12 text-mint-500"
                aria-hidden
              />
              <h3 className="mt-4 text-xl font-bold text-ink-900">
                Message received
              </h3>
              <p className="mt-2 text-ink-700">
                Thank you. The office will contact you shortly.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
              </div>
              <Field label="Email" name="email" type="email" required />
              <TextArea label="How can we help?" name="message" required />
              <Button type="submit" size="lg" className="w-full">
                Send message
                <Send className="h-4 w-4" aria-hidden />
              </Button>
              <p className="text-center text-xs text-ink-500">
                Your information is confidential and never shared.
              </p>
            </div>
          )}
        </form>
      </div>
    </Section>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
      <span
        className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600"
        aria-hidden
      >
        {icon}
      </span>
      <div>
        <p className="text-xs tracking-wider text-ink-500 uppercase">{label}</p>
        <p className="mt-1 font-medium text-ink-900">{children}</p>
      </div>
    </div>
  );
}

const inputClasses =
  "block w-full rounded-xl border border-ink-100 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-300 transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none";

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-900">
        {label}
        {required && <span className="ml-0.5 text-brand-600">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className={inputClasses}
        placeholder={label}
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  required,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-900">
        {label}
        {required && <span className="ml-0.5 text-brand-600">*</span>}
      </span>
      <textarea
        name={name}
        rows={4}
        required={required}
        className={inputClasses}
        placeholder="Tell us a bit about your reason for visiting..."
      />
    </label>
  );
}
