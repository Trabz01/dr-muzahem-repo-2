import React, { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { cn } from '../lib/utils';
import { Menu, X, Globe, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isTransparent = !isScrolled;

  // Track scroll position for header background
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Main navigation items - single page anchor navigation
  const navItems = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.training, href: '#training' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.testimonials, href: '#testimonials' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Main navigation bar - changes style on scroll or when not on home page */}
      <nav className={cn(
        "px-4 py-4 transition-all duration-300",
        isTransparent ? "bg-transparent" : "bg-white/90 backdrop-blur-md shadow-md py-3"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo / Branding */}
          <a href="#home" className="flex flex-col hover:opacity-80 transition-opacity">
            <span className={cn(
              "text-xl md:text-2xl font-bold tracking-tight transition-colors",
              isTransparent ? "text-white" : "text-primary-900"
            )}>
              {t.hero.name}
            </span>
            <span className={cn(
              "text-[10px] md:text-xs font-medium uppercase tracking-widest transition-colors",
              isTransparent ? "text-primary-200" : "text-primary-600"
            )}>
              {t.hero.title1}
            </span>
          </a>

          {/* Desktop navigation links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-primary-500",
                  isTransparent ? "text-white" : "text-slate-700"
                )}
              >
                {item.name}
              </motion.a>
            ))}
            
            {/* Language toggle button */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={cn(
                "flex items-center gap-2 text-sm font-bold transition-colors hover:text-primary-500",
                isTransparent ? "text-white" : "text-slate-700"
              )}
            >
              <Globe size={16} />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* CTA button */}
            <motion.a
              href="#contact"
              onClick={(event) => handleNavClick(event, '#contact')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-bold transition-all transform",
                isTransparent
                  ? "bg-white text-primary-900 hover:bg-primary-50"
                  : "bg-primary-600 text-white hover:bg-primary-700"
              )}
            >
              {t.nav.book}
            </motion.a>
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={cn(
                "p-2 transition-colors",
                isTransparent ? "text-white" : "text-primary-900"
              )}
              aria-label="Toggle language"
            >
              <Globe size={20} />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "p-2 transition-colors",
                isTransparent ? "text-white" : "text-primary-900"
              )}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile navigation menu - slides down */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {/* Mobile nav links */}
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  whileHover={{ x: 4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                  className="text-lg font-semibold text-slate-800 hover:text-primary-600 transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
              
              {/* Mobile CTA button */}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 bg-primary-600 text-white text-center py-3 rounded-xl font-bold"
              >
                {t.nav.book}
              </a>
              
              {/* Contact quick links in mobile menu */}
              <div className="mt-4 pt-4 border-t flex flex-col gap-3">
                <a href="tel:07508241883" className="flex items-center gap-3 text-slate-600 hover:text-primary-600">
                  <Phone size={18} />
                  <span>07508241883</span>
                </a>
                <a href="mailto:dr.muzahem@gmail.com" className="flex items-center gap-3 text-slate-600 hover:text-primary-600">
                  <Mail size={18} />
                  <span>dr.muzahem@gmail.com</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
