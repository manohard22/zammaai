import { Navigation } from "../components/Navigation";
import { ContactFooter } from "../components/ContactFooter";
import imgFile00000000D2C0722F85D795Ca1F117Bac1 from "figma:asset/de1e5ca4e8e2249ee46f8b943a96cdee520f0d51.png";
import imgRectangle24 from "figma:asset/ee296a02a168823dccd532383056297a6b78d0e0.png";
import imgRectangle25 from "figma:asset/b2b2821eede4d17e893e317c50dac17a2137f4ff.png";
import imgRectangle26 from "figma:asset/85e7622ceb7e42c88c128de213a58e5e3a79d2ff.png";
import imgRectangle27 from "figma:asset/6183f2edd95939fbc08d02a9b25f09e6900921c5.png";
import { Lightbulb, Users, Award, Target } from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly push the boundaries of what's possible with AI and emerging technologies.",
    image: imgRectangle24
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of teamwork and building strong partnerships with our clients.",
    image: imgRectangle25
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every project, delivering solutions that exceed expectations.",
    image: imgRectangle26
  },
  {
    icon: Target,
    title: "Impact",
    description: "We create solutions that make a meaningful difference in businesses and communities.",
    image: imgRectangle27
  }
];

const journey = [
  {
    title: "Company Founded",
    description: "Established ZammaAI with a vision to serve B2B and B2C businesses globally"
  },
  {
    title: "Global Client Base",
    description: "Delivered B2B SaaS and B2C mobile solutions for enterprises and startups worldwide"
  },
  {
    title: "AI Innovation Hub",
    description: "Launched AI research division focusing on enterprise solutions and consumer applications"
  },
  {
    title: "Global Expansion",
    description: "Serving 80+ B2B and B2C clients globally with 150+ successful projects and 25+ experts"
  }
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#100425] overflow-x-hidden">
      {/* Header Section */}
      <section className="relative min-h-[800px] overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(82,255,251,0.36)] to-[rgba(255,88,248,0.37)]" />
        <div className="absolute inset-0 bg-[#100425]/40" />

        {/* Glass effect background */}
        <div className="absolute inset-0 bg-[rgba(217,217,217,0.1)] backdrop-blur-sm border border-[rgba(248,248,248,0.26)] m-4 rounded-lg" 
          style={{
            boxShadow: 'inset 75px -75px 75px 0px rgba(165,165,165,0.1), inset -75px 75px 75px 0px rgba(255,255,255,0.1)'
          }}
        />

        <Navigation currentPage="about" />

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="text-white">About </span>
              <span className="bg-gradient-to-r from-[rgba(12,250,245,0.96)] to-[#FF06F5] bg-clip-text text-transparent">
                ZammaAI
              </span>
            </h1>
            
            <p className="text-white text-lg max-w-4xl mx-auto leading-relaxed">
              We are a forward-thinking software company dedicated to creating innovative solutions including web applications, mobile apps, and AI systems that transform businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* AI Image */}
            <div className="relative">
              <div className="border-4 border-[rgba(12,250,245,0.96)] rounded-lg p-4 bg-[rgba(16,4,37,0.6)] backdrop-blur-sm">
                <img 
                  src={imgFile00000000D2C0722F85D795Ca1F117Bac1} 
                  alt="AI Technology" 
                  className="w-full h-auto rounded"
                />
              </div>
            </div>

            {/* Mission Text */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="text-white">Our </span>
                <span className="bg-gradient-to-r from-[rgba(12,250,245,0.96)] to-[#100425] bg-clip-text text-transparent">
                  Mission
                </span>
              </h2>
              
              <div className="space-y-4 text-white text-lg leading-relaxed">
                <p>
                  At ZammaAI, we specialize in developing comprehensive software solutions for B2B and B2C businesses worldwide, including web applications, mobile apps, and AI-powered systems. Our mission is to help global businesses leverage technology to solve complex problems and accelerate digital transformation.
                </p>
                <p>
                  We combine cutting-edge development practices with deep understanding of B2B and B2C market dynamics to deliver solutions that drive measurable results. From enterprise SaaS platforms to consumer-facing mobile applications, we build technology that transforms businesses globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="relative py-16 border-t border-b border-[rgba(12,250,245,0.96)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            <svg className="w-12 h-16" viewBox="0 0 66 80" fill="none">
              <path 
                d="M21.928 5.8453C23.1551 2.71823 26.6307 2.71823 27.8578 5.8453L32.1605 16.8097C33.3013 19.7168 34.945 22.2497 36.9658 24.2144L44.9694 31.9962C46.7246 33.7029 46.7246 37.0913 44.9694 38.798L36.9658 46.5797C34.945 48.5444 33.3013 51.0774 32.1605 53.9844L27.8578 64.9489C26.6307 68.0759 23.1551 68.0759 21.928 64.9489L17.6253 53.9844C16.4845 51.0774 14.8408 48.5444 12.82 46.5797L4.81644 38.798C3.06119 37.0913 3.06119 33.7029 4.81644 31.9962L12.82 24.2144C14.8408 22.2497 16.4845 19.7168 17.6253 16.8097L21.928 5.8453ZM52.8483 57.0518C53.7732 54.6475 56.4425 54.6475 57.3669 57.0518C58.2162 59.259 59.4461 61.1884 60.9635 62.6931L61.3679 63.0943C62.9038 64.6177 62.9038 67.5951 61.3679 69.1186L60.9635 69.5198C59.4461 71.0242 58.2162 72.9538 57.3669 75.1614C56.4425 77.5653 53.7732 77.5653 52.8483 75.1614C51.9992 72.9538 50.7694 71.0242 49.2523 69.5198L48.8478 69.1186C47.3118 67.5951 47.3118 64.6177 48.8478 63.0943L49.2523 62.6931C50.7694 61.1884 51.9992 59.259 52.8483 57.0518Z" 
                fill="url(#paint0_linear)" 
                stroke="white" 
                strokeWidth="7" 
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="paint0_linear" x1="3.5" y1="40.2322" x2="62.5199" y2="40.2322" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0CFAF5" stopOpacity="0.96"/>
                  <stop offset="1" stopColor="#DE05FF"/>
                </linearGradient>
              </defs>
            </svg>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[rgba(12,250,245,0.96)] to-[#DE05FF] bg-clip-text text-transparent">
              Empowering businesses through intelligent technology
            </h2>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(12,250,245,0.96)] to-[#FF06F5] opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[rgba(12,250,245,0.96)] to-[#FF06F5] bg-clip-text text-transparent">
                Our
              </span>
              <span className="text-[#f3eeee]"> Values</span>
            </h2>
            <p className="text-white text-lg">
              The principles that guide our work and define our company culture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group">
                <div className="relative border-2 border-[#FF06F5] rounded-lg overflow-hidden bg-[rgba(16,4,37,0.6)] backdrop-blur-sm hover:border-[#0CFAF5] transition-all duration-300">
                  {/* Image */}
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={value.image} 
                      alt={value.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5]">
                        <value.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {value.title}
                      </h3>
                    </div>
                    <p className="text-white text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Journey
            </h2>
            <p className="text-2xl md:text-3xl bg-gradient-to-r from-[rgba(12,250,245,0.96)] to-[#FF06F5] bg-clip-text text-transparent">
              Building the future of software development, one innovation at a time
            </p>
          </div>

          <div className="border-2 border-[rgba(12,250,245,0.96)] rounded-lg p-8 bg-[rgba(16,4,37,0.6)] backdrop-blur-sm">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {journey.map((milestone, index) => (
                <div key={index} className="space-y-4">
                  <h3 className="text-lg font-bold text-white">
                    {milestone.title}
                  </h3>
                  <p className="text-white text-sm leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactFooter />
    </div>
  );
}
