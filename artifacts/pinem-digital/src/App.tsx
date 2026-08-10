import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import {
  ShoppingCart,
  Building2,
  LayoutGrid,
  Zap,
  Shield,
  Smartphone,
  Code2,
  MonitorPlay,
  Globe,
  Database,
  LifeBuoy,
  ArrowRight,
  Menu,
  X,
  Asterisk
} from 'lucide-react';
import pinemLogo from '@assets/file_00000000220481f68c2e7dd3169bf3f2_1786353706874.png';

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }: any) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction as keyof typeof directions] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const featurePills = [
    { icon: Zap, label: "Fast Delivery" },
    { icon: Shield, label: "Secure & Reliable" },
    { icon: Smartphone, label: "Mobile Responsive" },
    { icon: Code2, label: "Clean Code" },
  ];

  const fullServices = [
    { icon: MonitorPlay, title: "Web Design", desc: "Stunning, high-conversion interfaces tailored to your brand." },
    { icon: ShoppingCart, title: "E-Commerce", desc: "Robust online stores optimized to sell more products 24/7." },
    { icon: Building2, title: "Corporate Sites", desc: "Professional websites that establish authority and build trust." },
    { icon: Globe, title: "Landing Pages", desc: "Laser-focused single pages built to capture leads and drive action." },
    { icon: Database, title: "CMS Setup", desc: "Easy-to-manage content systems so you control your own site." },
    { icon: LifeBuoy, title: "Maintenance & Support", desc: "Ongoing technical support to keep your site fast and secure." }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      {/* Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'py-4 bg-background/80 backdrop-blur-xl border-b border-border shadow-lg shadow-black/20' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <div className="cursor-pointer flex flex-col leading-none" onClick={() => window.scrollTo(0, 0)}>
            <span className="font-display font-extrabold text-xl md:text-2xl tracking-tight text-white">PINEM <span className="text-primary">WEB DEV</span></span>
            <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase font-medium">We Build. You Grow.</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToId('services')} className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Services</button>
            <button onClick={() => scrollToId('we-build-for')} className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Who We Build For</button>
            <button onClick={() => scrollToId('pricing')} className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors">Pricing</button>
            <button onClick={() => scrollToId('contact')} className="h-11 px-6 rounded-full bg-white text-background font-bold text-sm hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Chat on WhatsApp
            </button>
          </div>
          
          <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 w-full bg-card border-b border-border shadow-2xl"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <button onClick={() => scrollToId('services')} className="text-left text-lg font-bold text-white">Services</button>
                <button onClick={() => scrollToId('we-build-for')} className="text-left text-lg font-bold text-white">Who We Build For</button>
                <button onClick={() => scrollToId('pricing')} className="text-left text-lg font-bold text-white">Pricing</button>
                <button onClick={() => scrollToId('contact')} className="h-14 mt-4 rounded-xl bg-primary text-white font-bold w-full shadow-[0_0_30px_rgba(59,91,255,0.3)]">
                  Chat on WhatsApp
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] pt-32 pb-20 flex items-center overflow-hidden">
        {/* Background ambient light */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
            
            {/* Left Content */}
            <div className="w-full lg:w-[55%] pt-10 lg:pt-0">
              <FadeIn>
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <span className="px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(59,91,255,0.2)]">Clean Code</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                  <span className="px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(59,91,255,0.2)]">Smart Design</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50 hidden sm:block"></span>
                  <span className="px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(59,91,255,0.2)] hidden sm:block">Real Results</span>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-[4rem] sm:text-[5.5rem] lg:text-[6.5rem] xl:text-[7.5rem] font-display font-black tracking-tighter uppercase leading-[0.9] text-white mb-6">
                  Websites <br />
                  That <span className="font-script lowercase text-primary text-[5rem] sm:text-[7rem] lg:text-[8rem] xl:text-[10rem] font-normal leading-[0.5] relative inline-block -rotate-3 -ml-2 drop-shadow-[0_0_30px_rgba(59,91,255,0.4)]">Work</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-xl sm:text-2xl text-muted-foreground max-w-xl mb-12 leading-relaxed">
                  We design and develop fast, modern and professional websites that help your business <strong className="text-white font-semibold">stand out and grow</strong> online.
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button onClick={() => scrollToId('contact')} className="group relative w-full sm:w-auto inline-flex h-16 items-center justify-center overflow-hidden rounded-full bg-primary px-10 font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(59,91,255,0.4)]">
                    <span className="mr-3 text-lg">Start Your Project</span>
                    <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button onClick={() => scrollToId('services')} className="w-full sm:w-auto inline-flex h-16 items-center justify-center rounded-full border-2 border-white/20 bg-transparent px-10 font-bold text-white transition-all hover:bg-white/10 hover:border-white/40">
                    <span className="text-lg">View Our Services</span>
                  </button>
                </div>
              </FadeIn>
            </div>

            {/* Right Visual */}
            <div className="w-full lg:w-[45%] relative">
              <FadeIn delay={0.4} direction="left">
                <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-[600px] flex items-center justify-center">
                   {/* Abstract Geometric shapes */}
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                     animate={{ opacity: 1, scale: 1, rotate: -5 }}
                     transition={{ duration: 1.2, ease: "easeOut" }}
                     className="absolute w-[110%] h-[110%] bg-primary/20 rounded-[4rem] -z-10 backdrop-blur-xl border border-primary/30"
                   ></motion.div>
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.9, rotate: 10 }}
                     animate={{ opacity: 1, scale: 1, rotate: 5 }}
                     transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                     className="absolute w-[100%] h-[100%] bg-blue-900/30 rounded-[3rem] -z-20 backdrop-blur-3xl"
                   ></motion.div>

                   {/* Laptop Mockup */}
                   <motion.div 
                     initial={{ y: 40, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     transition={{ duration: 0.8, delay: 0.5 }}
                     className="relative w-[90%] max-w-[500px] aspect-[16/10] bg-[#0A0C16] rounded-t-2xl rounded-b-lg border border-border shadow-[0_30px_100px_rgba(59,91,255,0.4)] flex flex-col"
                   >
                     {/* Screen Content - light bg so logo PNG blends naturally */}
                     <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#eef0f8] to-[#dde2f4] p-8 flex items-center justify-center rounded-t-[15px]">
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #3B5BFF 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                        <img src={pinemLogo} alt="Pinem Logo" className="w-48 relative z-10" />
                     </div>
                     {/* Keyboard base */}
                     <div className="h-4 bg-muted/80 border-t border-white/5 rounded-b-lg flex justify-center items-start pt-1">
                        <div className="w-1/4 h-1 bg-white/10 rounded-full"></div>
                     </div>
                   </motion.div>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* White Stripe Divider */}
      <div className="w-full h-1.5 bg-white" />

      {/* Feature Pills Strip */}
      <section className="relative z-20 mt-0 mb-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featurePills.map((feature, idx) => (
              <FadeIn key={idx} delay={0.1 * idx}>
                <div className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:border-primary/50 transition-colors shadow-xl shadow-black/50">
                  <div className="w-12 h-12 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base uppercase tracking-wider text-white">{feature.label}</h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* We Build For Section */}
      <section id="we-build-for" className="py-24 bg-card/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-7xl">
          <FadeIn>
            <div className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold uppercase tracking-widest text-sm mb-12 shadow-[0_0_20px_rgba(59,91,255,0.3)]">
              We Build For
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="group h-full bg-background border border-border rounded-[2rem] p-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <ShoppingCart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-display font-black mb-4 uppercase tracking-tight">Stores & <br/>Supermarkets</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Powerful e-commerce websites that sell more, process payments seamlessly, and keep customers coming back.
                </p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="group h-full bg-background border border-border rounded-[2rem] p-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-display font-black mb-4 uppercase tracking-tight">Corporate <br/>Companies</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Professional websites that build trust, strengthen your brand, and serve as your ultimate digital headquarters.
                </p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <div className="group h-full bg-background border border-border rounded-[2rem] p-10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Asterisk className="w-48 h-48" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#C8F135] group-hover:text-black group-hover:border-[#C8F135] transition-all duration-300">
                  <LayoutGrid className="w-8 h-8 text-white group-hover:text-black" />
                </div>
                <h3 className="text-2xl font-display font-black mb-4 uppercase tracking-tight">And More</h3>
                <p className="text-muted-foreground text-lg leading-relaxed relative z-10">
                  Any business, any industry — we've got you covered with custom solutions tailored exactly to your needs.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase mb-6">Our Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive web solutions to take your business to the next level.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fullServices.map((service, idx) => (
              <FadeIn key={idx} delay={0.1 * idx}>
                <div className="bg-card/50 border border-border rounded-3xl p-8 hover:bg-card transition-colors h-full flex flex-col">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-1">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <FadeIn>
            <div className="bg-[#C8F135] rounded-[3rem] p-10 md:p-16 lg:p-20 text-black flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-[0_0_100px_rgba(200,241,53,0.15)]">
              {/* Graphic element */}
              <div className="absolute right-0 top-0 text-black/5 -translate-y-1/4 translate-x-1/4 pointer-events-none">
                <Asterisk className="w-[600px] h-[600px]" />
              </div>

              <div className="relative z-10 w-full lg:w-3/5">
                <div className="inline-block border border-black/20 font-bold uppercase tracking-widest text-sm px-4 py-1.5 rounded-full mb-6">
                  Starting From
                </div>
                <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter mb-4 leading-none">
                  ₦100,000
                </h2>
                <div className="w-24 h-2 bg-black mb-8"></div>
                <p className="text-2xl font-medium max-w-md opacity-90">
                  Affordable, high-quality websites for businesses of all sizes.
                </p>
              </div>

              <div className="relative z-10 w-full lg:w-auto flex justify-start lg:justify-end">
                <button onClick={() => scrollToId('contact')} className="group flex items-center justify-center gap-3 bg-black text-white px-10 py-6 rounded-full text-xl font-bold transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto">
                  Get Started 
                  <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact / WhatsApp CTA Section */}
      <section id="contact" className="py-32 relative border-t border-border bg-card/30">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeIn>
            <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/30 shadow-[0_0_30px_rgba(59,91,255,0.3)]">
              <FaWhatsapp className="w-12 h-12 text-primary" />
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase mb-6 text-white">
              Let's Bring Your <br className="hidden md:block"/>Vision to Life
            </h2>
            <p className="text-2xl text-muted-foreground mb-12">
              Chat with us directly on WhatsApp to discuss your project.
            </p>
            
            <a 
              href="https://wa.me/2349063753231" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex flex-col sm:flex-row h-auto sm:h-20 items-center justify-center rounded-3xl sm:rounded-full bg-[#25D366] px-10 py-6 sm:py-0 font-bold text-black transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(37,211,102,0.4)] gap-4"
            >
              <div className="flex items-center gap-3 text-2xl">
                <FaWhatsapp className="w-8 h-8" />
                <span>Chat on WhatsApp</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-black/20"></div>
              <span className="text-xl opacity-90 tracking-wide font-display">0906 375 3231</span>
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-[300px] bg-primary/5 rounded-t-full blur-3xl pointer-events-none -translate-y-[-50%]"></div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex flex-col leading-none">
                <span className="font-display font-extrabold text-2xl tracking-tight text-white">PINEM <span className="text-primary">WEB DEV</span></span>
                <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase font-medium mt-1">We Build. You Grow.</span>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="font-display font-bold uppercase tracking-widest text-white/50 text-sm mb-2">
                Your Business. Our Code.
              </p>
              <p className="font-display font-bold uppercase tracking-widest text-primary text-sm">
                Endless Possibilities.
              </p>
            </div>
          </div>
          
          <div className="w-full h-px bg-border mb-8"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} PINEM Web Dev. All rights reserved.</p>
            <div className="flex gap-6">
              <button onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Back to Top</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
