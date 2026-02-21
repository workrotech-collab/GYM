/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Users, 
  Zap, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Menu,
  X,
  Star,
  ArrowRight,
  Target,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark/90 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="bg-brand p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Dumbbell className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">Hardcore</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold uppercase tracking-wider hover:text-brand transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#booking" className="btn-primary py-2 px-6 text-sm">
            Book Trial
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-dark border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-bold uppercase"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#booking" 
              className="btn-primary w-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Free Trial
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-brand/20 text-brand px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-6 border border-brand/30">
            <Zap className="w-4 h-4" />
            Bhiwandi's #1 Fitness Hub
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none mb-6">
            Stop Wishing. <br />
            <span className="text-brand">Start Doing.</span>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 leading-relaxed max-w-lg">
            Transform your body and mind at Hardcore Gym. Elite equipment, expert trainers, and a community that pushes you to your limits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#booking" className="btn-primary text-lg">
              Book Free Trial <ChevronRight className="w-5 h-5" />
            </a>
            <a href="#pricing" className="btn-outline text-lg">
              View Memberships
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
            <div>
              <div className="text-3xl font-black">500+</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Active Members</div>
            </div>
            <div>
              <div className="text-3xl font-black">10+</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Expert Trainers</div>
            </div>
            <div>
              <div className="text-3xl font-black">4.9/5</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Google Rating</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-10 bottom-20 hidden lg:block"
      >
        <div className="glass p-6 rounded-2xl max-w-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div className="font-bold">Next Transformation</div>
          </div>
          <p className="text-sm text-zinc-400">Join the 90-day challenge starting this Monday in Bhiwandi!</p>
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Weight Training",
      desc: "Comprehensive strength training with top-tier free weights and machines.",
      icon: <Dumbbell className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Personal Training",
      desc: "1-on-1 coaching tailored to your specific goals and fitness level.",
      icon: <Users className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Fat Loss Programs",
      desc: "Scientifically backed nutrition and workout plans to shred fat fast.",
      icon: <Target className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Strength & Conditioning",
      desc: "Improve athletic performance, power, and overall functional strength.",
      icon: <Zap className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1517931524326-bdd55a541177?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand font-bold uppercase tracking-widest mb-4">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">Push Your Limits</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group relative h-[400px] rounded-3xl overflow-hidden"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="bg-brand w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-black uppercase italic mb-2 tracking-tight">{service.title}</h4>
                <p className="text-zinc-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Monthly",
      price: "₹1,500",
      period: "per month",
      features: ["Full Gym Access", "Locker Room", "Free Orientation", "General Training"],
      popular: false
    },
    {
      name: "Quarterly",
      price: "₹3,500",
      period: "for 3 months",
      features: ["Full Gym Access", "Locker Room", "Diet Consultation", "General Training", "Save ₹1,000"],
      popular: true
    },
    {
      name: "Annual",
      price: "₹10,000",
      period: "per year",
      features: ["Full Gym Access", "Locker Room", "Personalized Diet Plan", "2 PT Sessions Free", "Best Value"],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand font-bold uppercase tracking-widest mb-4">Pricing Plans</h2>
          <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">Choose Your Path</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-brand bg-brand/5' : 'border-white/10 bg-card'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h4 className="text-xl font-bold uppercase mb-2">{plan.name}</h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-zinc-500 text-sm">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-brand" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="#booking" 
                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider transition-all text-center ${plan.popular ? 'bg-brand text-white hover:bg-red-700' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                Join Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: '',
    type: 'Free Trial',
    slot: 'Morning'
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', goal: '', type: 'Free Trial', slot: 'Morning' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="booking" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-brand font-bold uppercase tracking-widest mb-4">Book Your Session</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-6">Start Your Transformation Today</h3>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Ready to take the first step? Book a free trial session or a personal training consultation. Our team in Bhiwandi is ready to help you crush your goals.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold uppercase">Free 1-Day Pass</h4>
                  <p className="text-sm text-zinc-500">Experience our elite equipment and vibe.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold uppercase">Expert Consultation</h4>
                  <p className="text-sm text-zinc-500">Get a personalized plan from our trainers.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="text-2xl font-black uppercase italic mb-2">Booking Confirmed!</h4>
                <p className="text-zinc-400 mb-8">We'll contact you shortly to confirm your slot.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="btn-primary w-full"
                >
                  Book Another Session
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand transition-colors"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Your Fitness Goal</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand transition-colors appearance-none"
                    value={formData.goal}
                    onChange={(e) => setFormData({...formData, goal: e.target.value})}
                  >
                    <option value="" disabled>Select a goal</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="General Fitness">General Fitness</option>
                    <option value="Strength Training">Strength Training</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Session Type</label>
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand transition-colors appearance-none"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option value="Free Trial">Free Trial Session</option>
                      <option value="Personal Training">Personal Training Intro</option>
                      <option value="Consultation">General Consultation</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Preferred Slot</label>
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand transition-colors appearance-none"
                      value={formData.slot}
                      onChange={(e) => setFormData({...formData, slot: e.target.value})}
                    >
                      <option value="Morning">Morning (6 AM - 11 AM)</option>
                      <option value="Afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="Evening">Evening (5 PM - 10 PM)</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="btn-primary w-full py-4 text-lg"
                >
                  {status === 'loading' ? 'Processing...' : 'Confirm Booking'}
                </button>
                
                <div className="text-center">
                  <span className="text-zinc-500 text-sm">Or book via </span>
                  <a 
                    href="https://wa.me/919876543210?text=I'm%20interested%20in%20joining%20Hardcore%20Gym!" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-green-500 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop"
  ];

  return (
    <section id="gallery" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand font-bold uppercase tracking-widest mb-4">Our Environment</h2>
          <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">Where Champions Are Made</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-2xl overflow-hidden"
            >
              <img 
                src={img} 
                alt={`Gym ${idx}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-brand font-bold uppercase tracking-widest mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-8">Visit Hardcore Gym</h3>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-brand shrink-0">
                  <MapPin className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">Location</h4>
                  <p className="text-zinc-400">Shop No. 12, Fitness Plaza, Kalyan Road, Bhiwandi, Maharashtra 421302</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-brand shrink-0">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">Call Us</h4>
                  <p className="text-zinc-400">+91 98765 43210</p>
                  <p className="text-zinc-400">+91 91234 56789</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-brand shrink-0">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">Opening Hours</h4>
                  <p className="text-zinc-400">Mon - Sat: 6:00 AM - 10:00 PM</p>
                  <p className="text-zinc-400">Sunday: 8:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 h-[500px]">
            {/* Google Maps Placeholder for Bhiwandi */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60232.06733221971!2d73.02320505!3d19.29845775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bd210960692f%3A0x633391291353f84c!2sBhiwandi%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1708510000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="bg-brand p-1.5 rounded-lg">
            <Dumbbell className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic">Hardcore</span>
        </div>
        
        <p className="text-zinc-500 text-sm">
          © 2024 Hardcore Gym Bhiwandi. All rights reserved. Built for champions.
        </p>

        <div className="flex gap-8">
          <a href="#" className="text-xs uppercase font-bold tracking-widest text-zinc-500 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs uppercase font-bold tracking-widest text-zinc-500 hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/919876543210?text=Hi%20Hardcore%20Gym!%20I'd%20like%20to%20know%20more%20about%20memberships." 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-brand selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        
        {/* Transformation Section */}
        <section className="py-24 bg-brand overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="flex whitespace-nowrap animate-marquee">
              {[...Array(10)].map((_, i) => (
                <span key={i} className="text-[150px] font-black uppercase italic mr-20">Hardcore Fitness</span>
              ))}
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 text-white">
              Ready to rewrite your story?
            </h2>
            <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto font-medium">
              Join the strongest community in Bhiwandi. No excuses, just results.
            </p>
            <a href="#booking" className="bg-white text-brand hover:bg-zinc-100 font-black py-4 px-12 rounded-full text-xl uppercase tracking-widest transition-all inline-block">
              Start Now
            </a>
          </div>
        </section>

        <Pricing />
        <BookingForm />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
