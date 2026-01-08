import imgFile00000000Ad607207B0E9Ec79537Beee11 from "figma:asset/2a6d223bdd4779b9e3f3c9d453e0ab6612d6d58d.png";
import imgFile00000000Ad607207B0E9Ec79537Beee12 from "figma:asset/4ffef285e40e4ea91a70c5045a26df9b563ebc0c.png";
import imgFile000000001A3072079A7049B33C56004A11 from "figma:asset/a0163bca4a7fdabd93ce8915600b44f82a9aab70.png";

export function ContactFooter() {
  return (
    <footer className="relative py-12 overflow-hidden bg-[#100425]">
      {/* Decorative background image */}
      <div className="absolute bottom-0 left-0 h-32 w-36 opacity-20">
        <img 
          src={imgFile000000001A3072079A7049B33C56004A11} 
          alt="" 
          className="h-full w-full object-contain"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Company Info */}
          <div>
            <p className="text-white text-sm leading-relaxed max-w-lg">
              Pioneering the future of artificial intelligence with innovative software solutions that transform businesses and empower digital transformation.
            </p>
          </div>

          {/* Social Links */}
          <div className="md:text-right">
            <p className="text-white mb-3 font-semibold">Follow us on</p>
            <div className="flex gap-3 md:justify-end">
              <a 
                href="#" 
                className="w-10 h-10 hover:scale-110 transition-transform duration-300"
                aria-label="Facebook"
              >
                <img 
                  src={imgFile00000000Ad607207B0E9Ec79537Beee11} 
                  alt="Facebook" 
                  className="w-full h-full object-contain"
                />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 hover:scale-110 transition-transform duration-300"
                aria-label="Twitter"
              >
                <img 
                  src={imgFile00000000Ad607207B0E9Ec79537Beee12} 
                  alt="Twitter" 
                  className="w-full h-full object-contain"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/20 text-center">
          <p className="text-white/80 text-sm">
            © 2025 ZammaAI Software Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
