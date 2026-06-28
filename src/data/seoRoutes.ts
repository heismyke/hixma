import { portfolio } from "./portfolio";

export const SITE_URL = "https://www.hixmastudio.com";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/social-share-v2.png`;

type SeoRoute = {
  path: string;
  title: string;
  description: string;
  changefreq: "weekly" | "monthly";
  priority: string;
};

const staticRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "Hixma Studio | Websites and Products for Businesses",
    description: "Hixma Studio designs and builds clear, fast websites and digital products for businesses, from strategy and interface design through launch.",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/services",
    title: "Website and Product Design Services | Hixma Studio",
    description: "Explore Hixma Studio services for website design, product interfaces, launch setup, local SEO foundations, and ongoing care.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/pricing",
    title: "Website Packages and Custom Build Pricing | Hixma Studio",
    description: "Review starter, growth, and custom website package options for businesses that need focused design, development, and launch support.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/portfolio",
    title: "Website and Product Work Portfolio | Hixma Studio",
    description: "Browse Hixma Studio website and product examples across pharmacy, engineering, real estate, salons, restaurants, schools, clinics, and fashion.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/about",
    title: "About the Hixma Studio Build Process",
    description: "Learn how Hixma Studio approaches website and product work with a practical, craft-focused process for businesses.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/contact",
    title: "Start a Website or Product Project | Hixma Studio",
    description: "Contact Hixma Studio to discuss a website, product interface, or launch-ready digital build for your team.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/faq",
    title: "Website Project Questions and Answers | Hixma Studio",
    description: "Find answers about Hixma Studio timelines, revisions, hosting, domains, responsive design, payments, and website maintenance.",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/how-it-works",
    title: "How Hixma Studio Builds and Launches Websites",
    description: "See the Hixma Studio process for choosing a scope, gathering content, designing, reviewing, launching, and maintaining a website.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/niche/salon",
    title: "Salon Website Builds and Booking Pages | Hixma Studio",
    description: "See how Hixma Studio structures salon websites with service menus, galleries, booking paths, location details, and mobile-first pages.",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/niche/restaurant",
    title: "Restaurant Website Builds and Digital Menus | Hixma Studio",
    description: "See how Hixma Studio builds restaurant websites with digital menus, opening hours, delivery links, maps, and reservation paths.",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/niche/school",
    title: "School Website Builds for Admissions and Parent Inquiries | Hixma Studio",
    description: "See how Hixma Studio builds school websites with admissions pages, program directories, parent FAQs, notices, and inquiry forms.",
    changefreq: "monthly",
    priority: "0.6",
  },
];

const projectRoutes: SeoRoute[] = portfolio.map((project) => ({
    path: `/work/${project.slug}/live`,
    title: `${project.title} Website Preview | Hixma Studio`,
    description: `Preview the ${project.title} website direction by Hixma Studio, including its layout, project framing, and live domain reference.`,
    changefreq: "monthly" as const,
    priority: "0.6",
}));

export const seoRoutes: SeoRoute[] = [...staticRoutes, ...projectRoutes];

export const prerenderRoutes = seoRoutes.map((route) => route.path);

export function canonicalUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function getSeoRoute(pathname: string) {
  const normalizedPath = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return seoRoutes.find((route) => route.path === normalizedPath) ?? seoRoutes[0];
}
