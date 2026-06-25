import {
  BadgeCheck,
  BriefcaseBusiness,
  CalendarCheck,
  Globe2,
  LayoutTemplate,
  LifeBuoy,
  MessageCircle,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
} from "lucide-react";

export const siteConfig = {
  name: "Hixma Studio",
  email: "hello@hixmastudio.com",
  phone: "+234 800 123 4567",
  whatsapp: "https://wa.me/2348001234567?text=Hi%20Hixma%20Studio%2C%20I%20need%20a%20website%20quote",
  description:
    "Affordable, modern websites for startups and small businesses that need to look credible and win more customers online.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/how-it-works", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const industries = [
  "Salons",
  "Restaurants",
  "Schools",
  "Clinics",
  "Real estate",
  "Fashion brands",
  "Coaches",
  "Local services",
];

export const services = [
  {
    icon: LayoutTemplate,
    title: "Website Design",
    description: "Clean, mobile-ready business websites that explain what you do and make it easy to contact you.",
  },
  {
    icon: Rocket,
    title: "Fast Launch Setup",
    description: "Pages, forms, WhatsApp links, domain guidance, and launch support handled without technical stress.",
  },
  {
    icon: Search,
    title: "Local SEO Basics",
    description: "Search-friendly page structure, metadata, performance basics, and local business content that helps discovery.",
  },
  {
    icon: LifeBuoy,
    title: "Care & Maintenance",
    description: "Monthly updates, edits, backups, security checks, and content support after your site goes live.",
  },
];

export const benefits = [
  { icon: BadgeCheck, title: "Premium feel, practical pricing", text: "Polished pages and conversion-focused copy without agency-sized retainers." },
  { icon: CalendarCheck, title: "Delivery in days", text: "Most starter websites can be prepared in 5-10 business days once your details are ready." },
  { icon: MessageCircle, title: "Built for inquiries", text: "Clear calls to action, WhatsApp links, forms, and package paths on every core page." },
  { icon: ShieldCheck, title: "Simple handover", text: "We explain what was built, what you own, and how monthly support works in plain language." },
];

export const packages = [
  {
    name: "Starter Website",
    price: "$299",
    tag: "Best for new businesses",
    description: "A sharp single-page or compact website for getting online quickly.",
    features: ["Up to 5 sections/pages", "Mobile responsive design", "WhatsApp and contact form", "Basic SEO setup", "1 revision round"],
    cta: "Start Small",
    highlighted: true,
  },
  {
    name: "Growth Website",
    price: "$599",
    tag: "Best for growing teams",
    description: "A fuller website for businesses that need services, portfolio, FAQs, and stronger lead capture.",
    features: ["Up to 8 custom pages", "Service and pricing sections", "Portfolio or gallery", "SEO-friendly metadata", "2 revision rounds"],
    cta: "Build for Growth",
    highlighted: false,
  },
  {
    name: "Premium Custom",
    price: "$999+",
    tag: "Best for custom needs",
    description: "A tailored site for bookings, ecommerce, dashboards, integrations, or advanced content.",
    features: ["Custom page structure", "Advanced forms or integrations", "Booking or ecommerce setup", "Conversion copy support", "Launch strategy call"],
    cta: "Request Quote",
    highlighted: false,
  },
];

export const processSteps = [
  { title: "Choose a package", text: "Pick the website package that matches your current business stage and budget." },
  { title: "Send your details", text: "Share your services, images, logo, contact details, and examples you like." },
  { title: "We build your site", text: "We design, write clean page sections, connect inquiry paths, and prepare the first version." },
  { title: "Review and edit", text: "You request changes in plain language. We refine the pages until the message feels right." },
  { title: "Launch", text: "Your site goes live with mobile checks, metadata, forms, and WhatsApp links in place." },
  { title: "Maintain monthly", text: "Optional care plans keep content fresh, secure, backed up, and easy to update." },
];

export const portfolio = [
  { title: "LuxeGlow Salon", category: "Salon", description: "Elegant service pages, gallery, booking CTA, and WhatsApp inquiry flow.", image: "from-[#111110] via-[#1c1c1a] to-[#2a2b25]" },
  { title: "Pepper & Plate", category: "Restaurant", description: "Menu highlights, location details, opening hours, and delivery links.", image: "from-[#10100f] via-[#1b1b18] to-[#2e3026]" },
  { title: "Greenfield Academy", category: "School", description: "Admissions-focused pages with programs, term dates, FAQs, and parent inquiries.", image: "from-[#111111] via-[#1f201d] to-[#303226]" },
  { title: "PrimeNest Realty", category: "Real estate", description: "Property cards, lead forms, neighborhood trust signals, and agent contact paths.", image: "from-[#0f0f0e] via-[#1a1a19] to-[#2b2b28]" },
  { title: "CarePoint Clinic", category: "Clinic", description: "Service overview, appointment CTA, trust blocks, and mobile-first contact flow.", image: "from-[#111210] via-[#1d1e1a] to-[#33362a]" },
  { title: "ModaLane Fashion", category: "Fashion", description: "Lookbook-style layout, product highlights, social proof, and launch-ready pages.", image: "from-[#10100f] via-[#1a1a18] to-[#2d2f24]" },
];

export const testimonials = [
  { quote: "We had no website and needed something clean before a campaign. The first version was ready fast and customers started using the WhatsApp button immediately.", name: "Amina Bello", role: "Salon owner" },
  { quote: "The process was simple. We sent photos, prices, and services, then got a site that finally made the business look established.", name: "Daniel Okoro", role: "Restaurant founder" },
  { quote: "I liked that everything was explained without technical talk. The pricing was clear and the finished pages were easy for parents to understand.", name: "Tara Williams", role: "School administrator" },
];

export const faqs = [
  { question: "How long does a small business website take?", answer: "Most starter websites take 5-10 business days after we receive your logo, content, business details, and images. Larger or custom websites can take 2-4 weeks." },
  { question: "Can you help if I do not have content yet?", answer: "Yes. We can shape your services, about section, FAQs, and calls to action from a short business questionnaire." },
  { question: "Will my website work on phones?", answer: "Yes. Every package is built responsively for mobile, tablet, and desktop because most small business visitors browse on phones first." },
  { question: "Do you help with domain and hosting?", answer: "Yes. We can guide setup, connect your domain, and recommend hosting options based on your budget and website type." },
  { question: "How many revisions are included?", answer: "Starter includes one revision round, Growth includes two, and Premium/custom projects include a revision plan based on scope." },
  { question: "Can I pay in stages?", answer: "Yes. Most projects start with a deposit, then the balance is paid before launch. Custom projects may use milestone payments." },
  { question: "Do you offer maintenance after launch?", answer: "Yes. Monthly care plans can include updates, small edits, backups, performance checks, and content changes." },
];

export const addOns = ["Logo refresh", "Copywriting support", "Google Business Profile setup", "Extra pages", "Blog setup", "Booking integration", "Basic ecommerce", "Monthly maintenance"];

export const comparisonRows = [
  ["Pages included", "Up to 5", "Up to 8", "Custom"],
  ["Responsive design", "Included", "Included", "Included"],
  ["WhatsApp CTA", "Included", "Included", "Included"],
  ["SEO metadata", "Basic", "Enhanced", "Advanced"],
  ["Portfolio/gallery", "Optional", "Included", "Included"],
  ["Integrations", "Simple form", "Forms + embeds", "Bookings/ecommerce/custom"],
  ["Revision rounds", "1", "2", "Scoped to project"],
];

export const footerGroups = [
  { title: "Services", links: ["Website Design", "Website Redesign", "Maintenance Plans", "Local SEO Setup"] },
  { title: "Company", links: ["About Us", "Portfolio", "How It Works", "Pricing"] },
  { title: "Resources", links: ["FAQ", "Request Quote", "WhatsApp Us", "Book a Call"] },
];

export const nichePages = [
  { icon: Store, title: "Salon websites", text: "Service menus, gallery sections, booking CTAs, and location details for beauty brands.", href: "/niche/salon" },
  { icon: BriefcaseBusiness, title: "Restaurant websites", text: "Menus, opening hours, maps, delivery links, and event or catering inquiries.", href: "/niche/restaurant" },
  { icon: Globe2, title: "School websites", text: "Admissions pages, programs, parent FAQs, term updates, and inquiry forms.", href: "/niche/school" },
  { icon: Smartphone, title: "Mobile-first local sites", text: "Fast pages designed for customers who discover you on Instagram, Maps, or WhatsApp.", href: "/contact" },
  { icon: Sparkles, title: "Brand refresh pages", text: "Modern page layouts that make older businesses look credible without starting from zero.", href: "/portfolio" },
];
