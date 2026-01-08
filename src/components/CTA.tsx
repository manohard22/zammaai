export function CTA() {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(82,255,251,0.67)] to-[rgba(255,88,248,0.7)]" />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-[#100425]/40" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto">
          Let's discuss how our B2B and B2C software solutions can accelerate digital transformation for your global business.
        </p>

        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF06F5] to-[rgba(12,250,245,0.96)] rounded-lg blur-lg opacity-75" />
          <button className="relative px-10 py-4 bg-gradient-to-r from-[#FF06F5] to-[rgba(12,250,245,0.96)] border border-[#FF06F5] text-white font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
