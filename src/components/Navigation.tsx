import { useState, useEffect } from "react";
import imgFile0000000047107209A0Ac39E2Afcccdce1 from "figma:asset/1f58bc52e69db5422494babe6a2a4578345ad58d.png";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  currentPage?: "home" | "contact" | "about";
}

export function Navigation({ currentPage = "home" }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateTo = (page: string) => {
    setIsMenuOpen(false);
    // In a real app, you'd use React Router or similar
    if (page === "home") {
      window.location.href = "/";
    } else if (page === "contact") {
      window.location.href = "/contact";
    } else if (page === "about") {
      window.location.href = "/about";
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#100425]/95 backdrop-blur-sm shadow-lg' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo("home")}>
            <img src={imgFile0000000047107209A0Ac39E2Afcccdce1} alt="ZammaAI Logo" className="h-16 w-auto" />
            <span className="bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent text-xl font-semibold">
              ZammaAI
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigateTo("home")} 
              className={`transition-colors ${currentPage === "home" ? 'bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent' : 'text-white hover:text-[#0CFAF5]'}`}
            >
              HOME
            </button>
            <button 
              onClick={() => navigateTo("home")}
              className="text-white hover:text-[#0CFAF5] transition-colors"
            >
              OUR EXPERTISE
            </button>
            <button 
              onClick={() => navigateTo("contact")} 
              className={`transition-colors ${currentPage === "contact" ? 'bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent' : 'text-white hover:text-[#0CFAF5]'}`}
            >
              CONTACT
            </button>
            <button 
              onClick={() => navigateTo("about")} 
              className={`transition-colors ${currentPage === "about" ? 'bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent' : 'text-white hover:text-[#0CFAF5]'}`}
            >
              ABOUT
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1a0a3a]/98 backdrop-blur-md border-t border-[#DC00D3]/20">
          <div className="px-4 py-4 space-y-3">
            <button 
              onClick={() => navigateTo("home")} 
              className={`block w-full text-left py-2 transition-colors ${currentPage === "home" ? 'bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent' : 'text-white hover:text-[#0CFAF5]'}`}
            >
              HOME
            </button>
            <button 
              onClick={() => navigateTo("home")}
              className="block w-full text-left py-2 text-white hover:text-[#0CFAF5] transition-colors"
            >
              OUR EXPERTISE
            </button>
            <button 
              onClick={() => navigateTo("contact")} 
              className={`block w-full text-left py-2 transition-colors ${currentPage === "contact" ? 'bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent' : 'text-white hover:text-[#0CFAF5]'}`}
            >
              CONTACT
            </button>
            <button 
              onClick={() => navigateTo("about")} 
              className={`block w-full text-left py-2 transition-colors ${currentPage === "about" ? 'bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] bg-clip-text text-transparent' : 'text-white hover:text-[#0CFAF5]'}`}
            >
              ABOUT
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
