import { useState } from "react";
import { Navigation } from "../components/Navigation";
import { ContactFooter } from "../components/ContactFooter";
import imgFile00000000528471Fd97Fdf7E504Ef58291 from "figma:asset/67e357498010af8309c72f72c761510b03d9b998.png";
import { Mail, Users, Globe } from "lucide-react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#100425] overflow-x-hidden">
      {/* Header Section */}
      <section className="relative min-h-[600px] overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0">
          <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#0CFAF5]/30 via-[#DC00D3]/30 to-[#FF06F5]/30 blur-[150px]" />
        </div>

        {/* Glass effect background */}
        <div className="absolute inset-0 bg-[rgba(217,217,217,0.1)] backdrop-blur-sm border border-[rgba(248,248,248,0.26)] m-4 rounded-lg" 
          style={{
            boxShadow: 'inset 75px -75px 75px 0px rgba(165,165,165,0.1), inset -75px 75px 75px 0px rgba(255,255,255,0.1)'
          }}
        />

        <Navigation currentPage="contact" />

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="text-white">Get In </span>
              <span className="bg-gradient-to-r from-[#FF06F5] to-[rgba(12,250,245,0.96)] bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            
            <div className="space-y-2 text-white text-lg max-w-4xl mx-auto">
              <p>Ready to transform your Indian business with our software solutions?</p>
              <p>Let's discuss how we can help you achieve your goals with web applications, mobile</p>
              <p>apps, and AI technology tailored for Indian markets.</p>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold pt-6 bg-gradient-to-r from-[rgba(113,255,252,0.96)] to-[#FF6CF9] bg-clip-text text-transparent">
              Let's Start a Conversation
            </h2>

            <p className="text-white max-w-5xl mx-auto leading-relaxed">
              Whether you're looking to build a web application for Indian users, develop a mobile app with UPI integration, implement AI solutions for Indian languages, or need technical consulting for your Indian business, we're here to help. Our team of experts understands the Indian market and is ready to discuss your unique challenges.
            </p>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-32">
          <img 
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 116'%3E%3Crect fill='%23100425' width='1440' height='116'/%3E%3C/svg%3E"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(82,255,251,0.67)] to-[rgba(255,88,248,0.7)]" />
        <div className="absolute inset-0 bg-[#100425]/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Response Time */}
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm">
                  <Mail className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FF6CF9] to-[rgba(113,255,252,0.96)] bg-clip-text text-transparent">
                Response Time
              </h3>
              <p className="text-white text-sm md:text-base">
                We typically respond within 24 hours during business days.
              </p>
            </div>

            {/* Expert Consultation */}
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm">
                  <Users className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[rgba(113,255,252,0.96)] to-[#FF6CF9] bg-clip-text text-transparent">
                Expert Consultation
              </h3>
              <p className="text-white text-sm md:text-base">
                We typically respond within 24 hours during business days.
              </p>
            </div>

            {/* Global Support */}
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm">
                  <Globe className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FF2DF6] to-[rgba(45,251,247,0.96)] bg-clip-text text-transparent">
                Global Support
              </h3>
              <p className="text-white text-sm md:text-base">
                We provide support across multiple time zones to serve our global clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <span className="text-white">Send Us a </span>
            <span className="bg-gradient-to-r from-[#FF06F5] to-[rgba(12,250,245,0.96)] bg-clip-text text-transparent">
              Message
            </span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Illustration */}
            <div className="hidden lg:block">
              <img 
                src={imgFile00000000528471Fd97Fdf7E504Ef58291} 
                alt="Contact Us" 
                className="w-full h-auto"
              />
            </div>

            {/* Form */}
            <div className="bg-[rgba(16,4,37,0.6)] backdrop-blur-sm border border-[rgba(12,250,245,0.3)] rounded-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-white font-medium">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    required
                    className="w-full px-4 py-3 bg-white border border-[#D9D9D9] rounded text-[#3c3c3c] focus:outline-none focus:border-[#0CFAF5] transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-white font-medium">
                    Email*
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="youremail@company.com"
                    required
                    className="w-full px-4 py-3 bg-white border border-[#D9D9D9] rounded text-[#383838] focus:outline-none focus:border-[#0CFAF5] transition-colors"
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label htmlFor="company" className="block text-white font-medium">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full px-4 py-3 bg-white border border-[#D9D9D9] rounded text-[#3f3e3e] focus:outline-none focus:border-[#0CFAF5] transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-white font-medium">
                    Message*
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or inquiry..."
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white border border-[#D9D9D9] rounded text-[#3d3d3d] focus:outline-none focus:border-[#0CFAF5] transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-[#0CFAF5] to-[#FF06F5] border border-[rgba(12,250,245,0.96)] text-white font-semibold rounded hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="relative py-16 bg-gradient-to-r from-[#FF06F5] to-[rgba(12,250,245,0.96)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Offices
          </h2>
          <p className="text-white text-lg">
            Find us in major Indian tech hubs
          </p>
        </div>
      </section>

      <ContactFooter />
    </div>
  );
}
