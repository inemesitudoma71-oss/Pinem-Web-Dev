import React, { type ReactNode, useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { 
  Code2, 
  TrendingUp, 
  Search, 
  Fingerprint, 
  Share2, 
  Layers,
  ArrowRight,
  Menu,
  X,
  CheckCircle2
} from 'lucide-react';

const queryClient = new QueryClient();

const FadeIn = ({ 
  children, 
  delay = 0, 
  direction = "up", 
  className = "" 
}: { 
  children: ReactNode, 
  delay?: number, 
  direction?: "up" | "down" | "left" | "right" | "none", 
  className?: string 
}) => {
  const directions = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { x: 30, y: 0 },
    right: { x: -30, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const services = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Web Design & Development",
      description: "High-performance, beautifully crafted websites engineered to convert visitors into loyal customers."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Digital Marketing",
      description: "Data-driven campaigns that maximize ROI and put your brand directly in front of the right audience."
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "SEO & Content Strategy",
      description: "Dominate search rankings with targeted strategies that build sustainable, long-term organic traffic."
    },
    {
      icon: <Fingerprint className="w-6 h-6" />,
      title: "Brand Identity",
      description: "Memorable visual identities and messaging frameworks that differentiate you from the competition."
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Social Media Management",
      description: "Engaging social presence that builds community, drives awareness, and fosters genuine brand loyalty."
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "UI/UX Design",
      description: "Intuitive, user-centric interfaces that deliver frictionless experiences and drive product adoption."
    }
  ];

  const stats = [
    { value: "50+", label: "Clients Served" },
    { value: "$10M+", label: "Client Revenue" },
    { value: "99%", label: "Retention Rate" },
    { value: "24/7", label: "Dedicated Support" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden relative">
      {/* Noise overlay for premium studio texture */}
      <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.02] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'py-4 bg-background/80 backdrop-blur-lg border-b border-border shadow-sm' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="font-display font-bold text-2xl tracking-tight cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            PINEM <span className="text-primary">Digital</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Services</button>
            <button onClick={scrollToContact} className="h-10 px-6 rounded-full bg-white text-black font-medium text-sm hover:bg-gray-200 transition-colors">
              Contact Us
            </button>
          </div>
          
          <button className="md:hidden text-foreground" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-card border-b border-border overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-4">
                <button onClick={() => { setIsMobileMenuOpen(false); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-left text-lg font-medium py-2">Services</button>
                <button onClick={scrollToContact} className="h-12 px-6 rounded-lg bg-primary text-primary-foreground font-bold w-full mt-4">
                  Contact Us
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 pb-12 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-40 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Premium Digital Agency
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tighter mb-6 leading-[1.1]">
              Dominate your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">digital market.</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              We are a sharp, results-driven digital studio helping forward-thinking businesses build authority, outpace competitors, and scale revenue.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={scrollToContact} className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-primary px-8 font-medium text-primary-foreground transition-all hover:scale-105 active:scale-95 w-full sm:w-auto">
                <span className="mr-2">Start Your Project</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex h-14 items-center justify-center rounded-full border border-border bg-transparent px-8 font-medium text-foreground transition-all hover:bg-white/5 w-full sm:w-auto">
                View Our Services
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden border-y border-border/50 bg-card/30">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-x-0 lg:divide-x divide-border">
            {stats.map((stat, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="text-center lg:px-8">
                <div className="text-4xl md:text-5xl font-display font-extrabold text-white mb-2">{stat.value}</div>
                <div className="text-primary font-medium tracking-wide uppercase text-xs md:text-sm">{stat.label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6">
          <div className="mb-16 md:mb-24">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-4">Precision Services</h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Everything you need to establish a dominant online presence, engineered for performance and scale.
              </p>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <FadeIn key={idx} delay={0.1 + (idx * 0.1)}>
                <div className="group h-full p-8 rounded-2xl bg-card border border-card-border hover:border-primary/50 transition-colors relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-5 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-32 h-32 text-primary" })}
                  </div>
                  
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 relative z-10">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 relative z-10">{service.title}</h3>
                  <p className="text-muted-foreground relative z-10 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 md:py-32 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 leading-tight">No fluff.<br/>Just results.</h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                  We don't believe in vanity metrics or empty promises. We build strategic digital assets designed to create a measurable impact on your bottom line. Partnering with us means gaining a dedicated team obsessed with your success.
                </p>
              </FadeIn>
              
              <div className="space-y-5">
                {[
                  "Elite engineering & stunning design",
                  "Data-driven strategic decisions",
                  "Transparent communication & reporting",
                  "Rapid execution and continuous support"
                ].map((item, idx) => (
                  <FadeIn key={idx} delay={0.2 + (idx * 0.1)} direction="right">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-foreground/90">{item}</span>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full relative">
              <FadeIn delay={0.3} direction="left">
                <div className="aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden relative border border-border bg-card">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
                  
                  {/* Conceptual grid background */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                     <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                      </svg>
                  </div>
                  
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/30 blur-[80px] rounded-full"></div>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-32 h-32 rounded-2xl border border-primary/30 bg-background/50 backdrop-blur-xl flex items-center justify-center shadow-[0_0_50px_rgba(0,240,255,0.15)] transition-transform duration-700 hover:scale-110">
                        <TrendingUp className="w-12 h-12 text-primary" />
                     </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA Section */}
      <section id="contact" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="rounded-3xl border border-border bg-card overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"></div>
              
              <div className="py-24 px-6 text-center relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6">Ready to grow your business?</h2>
                <p className="text-xl text-muted-foreground mb-12">
                  Skip the forms. Let's have a real conversation about your goals and how we can achieve them together.
                </p>
                
                <motion.a 
                  href="https://wa.me/1234567890" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-16 items-center justify-center rounded-full bg-[#25D366] px-10 font-bold text-black transition-shadow hover:shadow-[0_0_40px_rgba(37,211,102,0.4)]"
                >
                  <FaWhatsapp className="w-7 h-7 mr-3" />
                  <span className="text-lg">Chat on WhatsApp</span>
                </motion.a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-card/50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-display font-bold text-xl tracking-tight">
            PINEM <span className="text-primary">Digital</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} PINEM Digital. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ErrorBoundary resetKey="app">
          <LandingPage />
        </ErrorBoundary>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;