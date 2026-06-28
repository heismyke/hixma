import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { SeoMeta } from "@/components/SeoMeta";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Home } from "@/pages/Home";
import { Services } from "@/pages/Services";
import { Pricing } from "@/pages/Pricing";
import { Portfolio } from "@/pages/Portfolio";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Faq } from "@/pages/Faq";
import { HowItWorks } from "@/pages/HowItWorks";
import { ProjectLive } from "@/pages/ProjectLive";
import { SalonNiche } from "@/pages/niches/SalonNiche";
import { RestaurantNiche } from "@/pages/niches/RestaurantNiche";
import { SchoolNiche } from "@/pages/niches/SchoolNiche";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function ProjectRedirect() {
  const { slug } = useParams();
  return <Navigate to={slug ? `/work/${slug}/live` : "/portfolio"} replace />;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <SeoMeta />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/work/:slug" element={<ProjectRedirect />} />
          <Route path="/work/:slug/live" element={<ProjectLive />} />
          <Route path="/niche/salon" element={<SalonNiche />} />
          <Route path="/niche/restaurant" element={<RestaurantNiche />} />
          <Route path="/niche/school" element={<SchoolNiche />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
