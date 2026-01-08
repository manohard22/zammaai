import imgImage from "figma:asset/8914cd1acae3f495beb6583bf4797efce76d2838.png";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, Global Retail Corp",
    image: imgImage,
    text: "ZammaAI transformed our B2C e-commerce platform with cutting-edge web development. Sales increased by 250% within 6 months."
  },
  {
    name: "Michael Chen",
    role: "CTO, Enterprise Solutions Inc",
    image: imgImage,
    text: "Their B2B SaaS development expertise helped us scale globally. Exceptional quality and enterprise-grade support."
  },
  {
    name: "Emma Rodriguez",
    role: "Director, FinServe Global",
    image: imgImage,
    text: "ZammaAI's AI consulting services revolutionized our B2B platform. Best technology partner we've worked with."
  }
];

export function Testimonials() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(163,2,156,0.36)] via-[rgba(16,4,37,0.9)] to-[rgba(5,140,137,0.35)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-white">What Our </span>
            <span className="bg-gradient-to-r from-[#FF06F5] to-[rgba(12,250,245,0.96)] bg-clip-text text-transparent">
              Clients
            </span>
            <span className="text-white"> Say</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-500" />
              
              {/* Card */}
              <div className="relative bg-[rgba(16,4,37,0.6)] backdrop-blur-sm border border-[rgba(12,250,245,0.2)] rounded-lg p-6 hover:bg-[rgba(16,4,37,0.8)] transition-all duration-300">
                {/* Header */}
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full border-2 border-[#0CFAF5]"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FF8D28] text-[#FF8D28]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
