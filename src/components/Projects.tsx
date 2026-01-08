import imgFile00000000629C7209950F51A7225Eeeba1 from "figma:asset/b557201a1fa9e450675ed26efa2e0f4f6d76d0d4.png";
import imgFile00000000920C720984Cba084F065F92A1 from "figma:asset/77fc828dc591d3092c7285093ef36176e5a75ca5.png";
import imgFile000000002F287209B393F0959Bc663031 from "figma:asset/49392153a08d1fa44590f94e2646a82f277f8b57.png";

const projects = [
  {
    title: "Global E-Commerce Platform",
    description: "Enterprise B2C platform with multi-currency support and AI-powered recommendations",
    image: imgFile00000000629C7209950F51A7225Eeeba1,
    technologies: ["React", "AI/ML", "Node.js", "AWS"]
  },
  {
    title: "B2B SaaS Solution",
    description: "Cloud-based enterprise management platform serving global businesses",
    image: imgFile00000000920C720984Cba084F065F92A1,
    technologies: ["React", "PostgreSQL", "Python", "Azure"]
  },
  {
    title: "Mobile Banking App",
    description: "Secure B2C mobile banking solution with global payment gateway integration",
    image: imgFile000000002F287209B393F0959Bc663031,
    technologies: ["Flutter", "MongoDB", "Node.js", "Stripe"]
  }
];

export function Projects() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#100425] via-[#1a0a3a] to-[#100425]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">Featured </span>
            <span className="bg-gradient-to-r from-[rgba(255,6,245,0.37)] to-[rgba(12,250,245,0.36)] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mt-6">
            Showcasing our expertise in web development, mobile apps, and AI solutions
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF06F5] to-[#0CFAF5] rounded-lg blur opacity-0 group-hover:opacity-40 transition duration-500" />
              
              {/* Card */}
              <div className="relative border border-[#FF06F5] rounded-lg overflow-hidden bg-[rgba(16,4,37,0.8)] backdrop-blur-sm hover:border-[#0CFAF5] transition-all duration-300">
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#1a0a3a] to-[#100425]">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100425] via-transparent to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#0CFAF5] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs border border-[rgba(12,250,245,0.5)] rounded text-white bg-[rgba(12,250,245,0.1)] hover:bg-[rgba(12,250,245,0.2)] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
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
