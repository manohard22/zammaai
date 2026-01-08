const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "25+", label: "Happy Clients" },
  { value: "15+", label: "Team Members" },
  { value: "3+", label: "Years Experience" }
];

export function Stats() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100425] via-[#241b35] to-[#100425]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center group"
            >
              <div className="mb-2">
                <span className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[rgba(12,250,245,0.36)] to-[rgba(255,6,245,0.37)] bg-clip-text text-transparent group-hover:scale-110 inline-block transition-transform duration-300">
                  {stat.value}
                </span>
              </div>
              <p className="text-white text-sm md:text-base opacity-90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
