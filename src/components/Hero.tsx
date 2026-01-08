import imgFile00000000811C7209Af5D66132E14B4741 from "figma:asset/8878cb8f6ab1a5b20bdcd5f495d7376b56c26c75.png";
import imgFile0000000047107209A0Ac39E2Afcccdce1 from "figma:asset/1f58bc52e69db5422494babe6a2a4578345ad58d.png";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === "contact") {
      window.location.hash = "contact";
      return;
    }
    if (sectionId === "about") {
      window.location.hash = "about";
      return;
    }
    if (sectionId === "home") {
      window.location.hash = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#0CFAF5]/30 via-[#DC00D3]/30 to-[#FF06F5]/30 blur-[150px]" />
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-[#100425]/95 backdrop-blur-sm shadow-lg" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src={imgFile0000000047107209A0Ac39E2Afcccdce1}
                alt="ZammaAI Logo"
                className="h-16 w-auto"
              />
              <span className="bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent text-xl font-semibold">
                ZammaAI
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-white hover:text-[#0CFAF5] transition-colors"
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-white hover:text-[#0CFAF5] transition-colors"
              >
                OUR EXPERTISE
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-[#0CFAF5] transition-colors"
              >
                CONTACT
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-white hover:text-[#0CFAF5] transition-colors"
              >
                ABOUT
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#1a0a3a]/98 backdrop-blur-md border-t border-[#DC00D3]/20">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left py-2 text-white hover:text-[#0CFAF5] transition-colors"
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left py-2 text-white hover:text-[#0CFAF5] transition-colors"
              >
                OUR EXPERTISE
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left py-2 text-white hover:text-[#0CFAF5] transition-colors"
              >
                CONTACT
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left py-2 text-white hover:text-[#0CFAF5] transition-colors"
              >
                ABOUT
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Content */}
      <div
        id="home"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-[rgba(12,250,245,0.36)] to-[rgba(255,6,245,0.37)] bg-clip-text text-transparent">
                AI Solutions
              </span>
            </h1>

            <p className="text-lg text-gray-300 max-w-2xl">
              We create innovative software solutions including
              web applications, mobile apps, and AI-powered
              systems that drive digital transformation for B2B
              and B2C businesses worldwide.
            </p>

            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] rounded-lg blur-sm opacity-75" />
              <button
                onClick={() => scrollToSection("contact")}
                className="relative px-8 py-4 bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] text-white font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Right Content - 3D Illustration */}
          <div className="relative lg:block hidden">
            <div className="relative">
              <img
                src={imgFile00000000811C7209Af5D66132E14B4741}
                alt="AI Visualization"
                className="w-full h-auto animate-float"
              />
              {/* Decorative lines */}
              <div className="absolute inset-0">
                <svg
                  className="absolute top-0 left-0 w-full h-full"
                  viewBox="0 0 667 667"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="667"
                    y2="0"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                  <line
                    x1="0"
                    y1="150"
                    x2="667"
                    y2="150"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                  <line
                    x1="0"
                    y1="300"
                    x2="667"
                    y2="300"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                  <line
                    x1="0"
                    y1="450"
                    x2="667"
                    y2="450"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                  <line
                    x1="150"
                    y1="0"
                    x2="150"
                    y2="667"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                  <line
                    x1="300"
                    y1="0"
                    x2="300"
                    y2="667"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                  <line
                    x1="450"
                    y1="0"
                    x2="450"
                    y2="667"
                    stroke="#DC00D3"
                    strokeOpacity="0.37"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#100425] to-transparent" />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}