import imgFile000000009Dac72079Df83A747Dcc09D21 from "figma:asset/6fd8774a391d262a857bb0af2536a104cb711382.png";
import imgFile000000009Dac72079Df83A747Dcc09D22 from "figma:asset/7a19d7212bdeb0a9bc4aed2d58597707f3662956.png";
import imgFile000000009Dac72079Df83A747Dcc09D23 from "figma:asset/7e390170d048293e69d8a50ba6db1fc36f75a581.png";
import imgFile000000008A9471Fabce4C0Dbcd9E729B11 from "figma:asset/4286bc02f36905bdf7b47851fd1582d108437cc4.png";

const services = [
  {
    title: "AI Development",
    description: "AI development services transform complex data into intelligent applications that help businesses work smarter and scale faster.",
    image: imgFile000000009Dac72079Df83A747Dcc09D21
  },
  {
    title: "Web Applications",
    description: "Our web application solutions are fast, secure, and designed to help businesses grow through modern, responsive design.",
    image: imgFile000000008A9471Fabce4C0Dbcd9E729B11
  },
  {
    title: "Mobile Apps",
    description: "Build powerful mobile experiences that connect your users anywhere, anytime. Transform ideas into seamless, high-performance apps for Android and iOS.",
    image: imgFile000000009Dac72079Df83A747Dcc09D22
  },
  {
    title: "Consulting Services",
    description: "Expert technology consulting to guide your digital transformation and strategic initiatives.",
    image: imgFile000000009Dac72079Df83A747Dcc09D23
  }
];

export function Services() {
  return (
    <section id="services" className="relative py-20 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#100425] via-[#1a0a3a] to-[#100425]" />
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#0CFAF5]/20 to-[#FF06F5]/20 blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">Our </span>
            <span className="bg-gradient-to-r from-[rgba(255,6,245,0.37)] to-[rgba(12,250,245,0.36)] bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mt-6">
            Comprehensive software solutions designed to accelerate your digital transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-500" />
              
              {/* Card */}
              <div className="relative border border-[rgba(12,250,245,0.3)] rounded-lg p-8 bg-[rgba(16,4,37,0.6)] backdrop-blur-sm hover:bg-[rgba(16,4,37,0.8)] transition-all duration-300 overflow-hidden">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(rgba(12,250,245,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(12,250,245,0.1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                  }} />
                </div>

                <div className="relative flex flex-col md:flex-row gap-6 items-center">
                  {/* Image */}
                  <div className="flex-shrink-0">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-48 h-48 md:w-56 md:h-56 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#0CFAF5] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
