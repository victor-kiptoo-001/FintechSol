import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Menu, X, ArrowRight, 
  Video, Wifi, PenTool, Shield, Lock, Activity, 
  CheckCircle, Star, Clock, ChevronDown, Facebook, Instagram 
} from 'lucide-react';

/* --- BRAND CONSTANTS --- */
const BRAND = {
  name: "FIN-TECH",
  sub: "SOLUTIONS",
  phone_display: "+254 714 558 073",
  phone_link: "254714558073",
  email: "dukesamoei@gmail.com",
  address: "P.O. BOX 362-30100, Eldoret, Kenya"
};

/* --- COMPONENTS --- */

// 1. Modern Navbar with Scroll Effect
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "About", href: "#about" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          {/* INCREASED LOGO SIZE: w-16 h-16 (64px) */}
          <div className="relative w-16 h-16 flex items-center justify-center bg-white rounded-full p-1 shadow-sm">
             <img 
              src="/LOGO.jpeg" 
              alt="Logo" 
              className="w-full h-full object-contain rounded-full"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }} 
            />
            {/* Fallback Icon if image fails */}
            <Shield className="text-[#002b5c] w-8 h-8 hidden" />
          </div>
          <div className={`flex flex-col leading-tight ${scrolled ? 'text-[#002b5c]' : 'text-white'}`}>
            <span className="font-extrabold text-2xl tracking-tight">FIN-TECH</span>
            <span className="text-xs font-bold tracking-[0.2em] text-[#b30000]">SOLUTIONS</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-semibold tracking-wide hover:text-[#b30000] transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-6 py-2.5 bg-[#b30000] text-white text-sm font-bold rounded-full shadow-lg hover:bg-red-700 transform hover:-translate-y-0.5 transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-[#002b5c]' : 'text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 ease-in-out overflow-hidden ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)} 
              className="text-lg font-medium text-gray-800 hover:text-[#b30000]"
            >
              {link.name}
            </a>
          ))}
          <hr className="border-gray-100" />
          <a 
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="text-center py-3 bg-[#002b5c] text-white rounded-lg font-bold shadow-md"
          >
            Request Quote
          </a>
        </div>
      </div>
    </nav>
  );
};

// 2. High-Impact Hero Section
const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center bg-[#002b5c]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=2070" 
          alt="Technology Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#002b5c] via-[#002b5c]/90 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#b30000]"></span>
            <span className="text-xs font-bold text-white tracking-widest uppercase">Eldoret's Premier Tech Partner</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Secure Your World With <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">Smart Technology</span>
          </h1>
          
          <p className="text-lg text-blue-100 mb-10 leading-relaxed max-w-xl">
            We provide enterprise-grade CCTV, Networking, and Security solutions for homes and businesses. Quality installation, simple management, reliable support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="px-8 py-4 bg-[#b30000] text-white rounded-lg font-bold text-lg hover:bg-red-700 transition shadow-lg hover:shadow-red-900/50 flex items-center justify-center gap-2 group">
              Get Started <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a href="tel:+254714558073" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-lg font-bold text-lg hover:bg-white hover:text-[#002b5c] transition flex items-center justify-center gap-2">
              <Phone size={20} /> Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Stats Ribbon */}
      <div className="absolute bottom-0 left-0 w-full bg-black/20 border-t border-white/10 backdrop-blur-md hidden md:block">
        <div className="container mx-auto px-6 py-6 flex justify-between text-white/90">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-[#b30000]" />
            <span className="font-semibold">Certified Technicians</span>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="text-[#b30000]" />
            <span className="font-semibold">1-Year Warranty</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="text-[#b30000]" />
            <span className="font-semibold">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// 3. Service Cards (Grid Layout)
const Services = () => {
  const services = [
    { icon: <Video />, title: "CCTV Surveillance", desc: "HD & IP Cameras, DVR/NVR setup, and remote mobile viewing configuration." },
    { icon: <Wifi />, title: "WiFi & Networking", desc: "Structured cabling, long-range access points, and enterprise router configuration." },
    { icon: <PenTool />, title: "Metal Fabrication", desc: "Custom security cages, camera brackets, and structural mounts tailored to your site." },
    { icon: <Lock />, title: "Access Control", desc: "Biometric scanners, smart locks, and video intercom systems for gates and doors." },
    { icon: <Activity />, title: "Electric Fencing", desc: "High-voltage perimeter security with alarm integration and automated gates." },
    { icon: <Shield />, title: "Maintenance AMC", desc: "Scheduled maintenance contracts to ensure your systems never go offline." },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#002b5c] mb-4">Our Expertise</h2>
          <div className="w-20 h-1.5 bg-[#b30000] mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600">We don't just install equipment; we design integrated solutions that solve real business problems.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-blue-100">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-[#002b5c] mb-6 group-hover:bg-[#002b5c] group-hover:text-white transition-colors duration-300">
                {React.cloneElement(s.icon, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Process Section (How We Work)
const Process = () => {
  const steps = [
    { num: "01", title: "Site Survey", desc: "We visit your location to assess risks and requirements." },
    { num: "02", title: "Quotation", desc: "You receive a detailed, transparent quote with no hidden fees." },
    { num: "03", title: "Installation", desc: "Our skilled team installs and configures your system neatly." },
    { num: "04", title: "Support", desc: "We train you on usage and provide 12 months of warranty." },
  ];

  return (
    <section id="process" className="py-24 bg-[#002b5c] text-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[#b30000] font-bold tracking-widest uppercase text-sm">Our Workflow</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2">Simple Steps to Security</h2>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 border-b border-[#b30000] pb-1 hover:text-[#b30000] transition">
            Start a Project <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {/* Connecting Line */}
              {i !== 3 && <div className="hidden md:block absolute top-8 left-full w-full h-[1px] bg-white/20 -ml-4"></div>}
              
              <div className="text-5xl font-black text-white/10 mb-4">{step.num}</div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-blue-200 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. About / Trust Section
const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -left-4 -top-4 w-24 h-24 bg-blue-50 rounded-full z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=2070" 
              alt="Technician at work" 
              className="relative z-10 rounded-2xl shadow-2xl w-full object-cover h-[400px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-[200px]">
              <div className="flex gap-1 text-yellow-400 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="font-bold text-[#002b5c] text-sm">"Excellent service and very neat wiring!"</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#002b5c] mb-6">Why Eldoret Businesses Trust Us</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At Fin-Tech Solutions, we combine technical expertise with local market understanding. We know the unique security and connectivity challenges in Eldoret, and we build solutions that last.
            </p>

            <div className="space-y-6">
              {[
                "We use genuine products from hikvision, Dahua, and Ubiquiti.",
                "Our technicians are fully trained and uniformed.",
                "We provide clear, written quotations before work begins."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600">
                    <CheckCircle size={16} />
                  </div>
                  <p className="font-medium text-gray-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 6. Contact Section
const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          {/* Contact Info */}
          <div className="md:w-2/5 bg-[#002b5c] p-10 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-blue-200 mb-8">Fill up the form and our team will get back to you within 24 hours.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone className="text-[#b30000]" />
                  <span>{BRAND.phone_display}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="text-[#b30000]" />
                  <span>{BRAND.email}</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="text-[#b30000]" />
                  <span>{BRAND.address}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-[#b30000] transition"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-[#b30000] transition"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Form */}
          <div className="md:w-3/5 p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600">First Name</label>
                  <input type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-[#002b5c] outline-none transition" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600">Last Name</label>
                  <input type="text" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-[#002b5c] outline-none transition" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-600">Service Required</label>
                <div className="relative">
                  <select className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-[#002b5c] outline-none appearance-none cursor-pointer">
                    <option>CCTV Installation</option>
                    <option>WiFi Networking</option>
                    <option>Metal Fabrication</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-600">Message</label>
                <textarea rows="4" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-[#002b5c] outline-none transition"></textarea>
              </div>

              <button className="w-full py-4 bg-[#b30000] text-white font-bold rounded-lg hover:bg-red-800 transition shadow-lg transform hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// 7. Footer
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t-4 border-[#b30000]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">{BRAND.name} {BRAND.sub}</h2>
            <p className="text-sm max-w-md">Quality, Simple, and Reliable Technical Services in Eldoret.</p>
          </div>
          <div className="text-sm">
            <p>&copy; 2025 Fin-Tech Solutions. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// 8. Floating WhatsApp Button
const FloatingWhatsApp = () => (
  <a 
    href={`https://wa.me/${BRAND.phone_link}`} 
    target="_blank" 
    rel="noreferrer"
    className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20b85c] transition-all z-50 hover:scale-110 flex items-center gap-2 group"
    aria-label="Chat on WhatsApp"
  >
    <Phone size={24} fill="currentColor" />
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold">Chat Now</span>
  </a>
);

/* --- MAIN APP --- */
function App() {
  return (
    // ADDED OVERFLOW-X-HIDDEN to fix right-side whitespace
    <div className="font-sans text-gray-800 bg-white scroll-smooth overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <About />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;