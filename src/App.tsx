import { Hero } from "./components/Hero";
import { WhyChoose } from "./components/WhyChoose";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Stats } from "./components/Stats";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { ContactPage } from "./pages/ContactPage";
import { AboutPage } from "./pages/AboutPage";
import { useState, useEffect } from "react";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    // Simple routing based on hash
    const hash = window.location.hash.slice(1);
    if (hash) {
      setCurrentPage(hash);
    }

    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1) || "home";
      setCurrentPage(newHash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (currentPage === "contact") {
    return <ContactPage />;
  }

  if (currentPage === "about") {
    return <AboutPage />;
  }

  return (
    <div className="min-h-screen bg-[#100425] overflow-x-hidden">
      <Hero />
      <WhyChoose />
      <Services />
      <Projects />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}