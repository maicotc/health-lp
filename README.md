# Dr. Helena Costa — Healthcare Landing Page

A modern, responsive landing page for a healthcare professional. Built with Vite, React 19, TypeScript, and TailwindCSS v4.

## Stack

| Concern        | Choice                              | Why                                                 |
| -------------- | ----------------------------------- | --------------------------------------------------- |
| Build / dev    | Vite 6                              | Instant dev server, no SSR magic for a single page  |
| UI             | React 19 + TypeScript               | Modern, type-safe component model                   |
| Styling        | TailwindCSS v4 (config-less)        | Utility-first, mobile-first, tokens in CSS          |
| Icons          | lucide-react                        | Clean, consistent line icons                        |
| SEO `<head>`   | React 19 native metadata hoisting   | `<title>`/`<meta>` tags lift into `<head>` natively |
| Class merging  | clsx + tailwind-merge               | Safely compose Tailwind classes in components       |
| Lint / format  | ESLint 9 (flat) + Prettier          | Catch errors + consistent formatting                |

## Folder structure

```
src/
├── components/
│   ├── layout/      # Navbar, Footer
│   ├── sections/    # Hero, About, Services, WhyChoose, Testimonials, FAQ, Contact, SEO
│   └── ui/          # Container, Section, Button (reusable primitives)
├── data/site.ts     # All copy: doctor info, services, FAQ, etc.
├── lib/cn.ts        # Tailwind class merge helper
├── styles/index.css # Tailwind import + @theme design tokens
├── App.tsx          # Page composition
└── main.tsx         # Entry point
```

## Getting started

Requirements: **Node.js 20+** (tested on Node 24).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Production build (outputs to ./dist)
npm run build

# 4. Preview the production build locally
npm run preview

# 5. Lint
npm run lint

# 6. Format with Prettier
npm run format
```

## Customizing content

All page copy — name, specialty, services, FAQ, contact info, SEO meta — lives in a single file:

```
src/data/site.ts
```

Edit it and everything updates. No component code needs to change.

## Design tokens

Brand colors, fonts, radii, and shadows are declared in CSS via Tailwind v4's `@theme` directive:

```
src/styles/index.css
```

Tokens are available in Tailwind classes (`bg-brand-600`, `text-ink-700`, `shadow-soft`, etc).

## Mobile-first

All layouts start with mobile styles and use Tailwind's `sm:`, `md:`, `lg:` breakpoint prefixes to scale up. Test by resizing your browser or using DevTools device mode.

## Accessibility

- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- `aria-*` attributes on interactive icons and form fields
- Visible focus rings via `:focus-visible`
- Color contrast meets WCAG AA against the white background

## Next steps (not implemented)

These are easy to add when the time comes:

- Real form submission (Formspree / Resend / custom API)
- Blog with MDX (migrate to Next.js or add `vite-plugin-mdx`)
- i18n (e.g. `react-i18next`)
- Animations (Framer Motion)
- Analytics (Plausible, Umami)
- Sitemap + robots.txt for production SEO

## License

Private — for the user's personal use and learning.
