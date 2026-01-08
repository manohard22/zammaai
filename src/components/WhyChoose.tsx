import imgRectangle7 from "figma:asset/4a479c2d241d7c6df808281fcfc80bc1be6b10ab.png";
import { Brain, Shield, Zap, Clock, Server, Link } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Advanced Machine Learning Models",
    color: "from-[#0CFAF5] to-[#FF06F5]"
  },
  {
    icon: Zap,
    title: "Real-time Data Processing",
    color: "from-[#FF06F5] to-[#0CFAF5]"
  },
  {
    icon: Shield,
    title: "Enterprise-grade Security",
    color: "from-[#0CFAF5] to-[#FF06F5]"
  },
  {
    icon: Server,
    title: "Scalable Cloud Infrastructure",
    color: "from-[#FF06F5] to-[#0CFAF5]"
  },
  {
    icon: Clock,
    title: "24/7 Technical Support",
    color: "from-[#0CFAF5] to-[#FF06F5]"
  },
  {
    icon: Link,
    title: "Custom Integration Solutions",
    color: "from-[#FF06F5] to-[#0CFAF5]"
  }
];

export function WhyChoose() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#100425] via-[#1a0a3a] to-[#100425]" />
      
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#0CFAF5]/20 to-[#FF06F5]/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-[rgba(12,250,245,0.36)] to-[rgba(255,6,245,0.37)] bg-clip-text text-transparent">
              ZammaAI?
            </span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {/* Background Image (subtle) */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <img src={imgRectangle7} alt="" className="w-full h-full object-cover" />
          </div>

          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg blur-xl"
                style={{
                  backgroundImage: `linear-gradient(to right, rgba(12,250,245,0.3), rgba(255,6,245,0.3))`
                }}
              />
              
              <div className="relative border border-[rgba(12,250,245,0.3)] rounded-lg p-6 bg-[rgba(16,4,37,0.6)] backdrop-blur-sm hover:bg-[rgba(16,4,37,0.8)] transition-all duration-300 hover:scale-105 hover:border-[rgba(12,250,245,0.6)]">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
