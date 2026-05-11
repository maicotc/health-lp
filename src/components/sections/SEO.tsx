import { site } from "@/data/site";

/**
 * SEO metadata. In React 19, `<title>`, `<meta>`, `<link>`, and `<script>`
 * tags rendered anywhere in the tree are automatically hoisted into `<head>`.
 * No provider or external library required.
 */
export function SEO() {
  const { title, description, url, locale } = site.seo;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: site.doctor.name,
    medicalSpecialty: "Cardiovascular",
    description,
    url,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.address,
    },
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Structured data */}
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </>
  );
}
