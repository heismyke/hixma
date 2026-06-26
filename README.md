# Hixma Studio

Hixma Studio is a responsive React website for a small web/product studio. The site presents the studio's services, process, pricing, portfolio-style demo projects, niche landing pages, FAQs, and contact paths with a dark, minimal visual system.

The current homepage positioning is intentionally builder-focused rather than sales-agency focused: it emphasizes craft, practical delivery, and finished work.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React icons

## Main Features

- Minimal homepage hero with studio-focused copy and project CTA.
- Responsive hero image using a local public asset.
- Scroll-to-top behavior on route changes.
- Shared animated section wrapper using Framer Motion.
- Staggered reveal animations for repeated card grids.
- Services, pricing, portfolio, about, process, FAQ, and contact pages.
- Niche demo landing pages for salons, restaurants, and schools.
- Floating WhatsApp contact entry point.
- Reusable UI components for buttons, sections, pricing cards, portfolio cards, testimonials, FAQs, and CTA blocks.

## Pages

The app routes are defined in `src/App.tsx`.

- `/` - Homepage
- `/services` - Services overview
- `/pricing` - Website package options
- `/portfolio` - Demo project examples
- `/about` - Studio information
- `/contact` - Contact and inquiry page
- `/faq` - Frequently asked questions
- `/how-it-works` - Process overview
- `/niche/salon` - Salon landing page demo
- `/niche/restaurant` - Restaurant landing page demo
- `/niche/school` - School landing page demo

## Project Structure

```text
src/
  App.tsx
  main.tsx
  index.css
  data/
    site.ts
  components/
    layout/
      Header.tsx
      Footer.tsx
      FloatingWhatsApp.tsx
    sections/
      ValueAccordion.tsx
    ui/
      Button.tsx
      CtaBanner.tsx
      FaqAccordion.tsx
      FeatureCard.tsx
      PortfolioCard.tsx
      PricingCard.tsx
      Section.tsx
      TestimonialCard.tsx
  pages/
    Home.tsx
    Services.tsx
    Pricing.tsx
    Portfolio.tsx
    About.tsx
    Contact.tsx
    Faq.tsx
    HowItWorks.tsx
    niches/
      SalonNiche.tsx
      RestaurantNiche.tsx
      SchoolNiche.tsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - starts the Vite development server.
- `npm run build` - runs TypeScript build checks and creates the production bundle.
- `npm run preview` - serves the production build locally.
- `npm run lint` - runs ESLint.

## Lint Note

This project currently has ESLint 9 installed, but no `eslint.config.js` flat config is present. As a result, `npm run lint` will fail until an ESLint 9-compatible configuration file is added or the project is migrated from an older `.eslintrc` setup.

## Design Direction

The visual system uses a restrained dark theme with lime accents, simple borders, compact cards, and motion that supports scanning rather than distracting from the content.

Current homepage priorities:

- Speak like a hands-on studio, not a sales funnel.
- Lead with building and craft.
- Keep the hero concise.
- Use clear project-oriented CTAs.
- Keep sections simple, readable, and responsive.

## Assets

Public assets live in `public/`. The homepage hero currently uses:

```text
public/pexels-jakubzerdzicki-36496927.jpg
```

## Deployment

The project is a standard Vite app. Any platform that supports static Vite deployments can build it with:

```bash
npm run build
```

The generated output is written to `dist/`.
