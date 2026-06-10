import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  onOpenOrderModal: (serviceId?: string) => void;
}

export default function Navigation({ onOpenOrderModal }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre Mí', href: '#sobre-mi' },
    { name: 'Portafolio', href: '#portafolio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Proceso', href: '#proceso' },
    { name: 'Testimonios', href: '#testimonios' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const id = href.slice(1);
    const element = document.getElementById(id);
    if (element) {
      try {
        // First try the native scrollIntoView which honors scroll-padding-top flawlessly in all scroll contexts (including iframe containers)
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      } catch (err) {
        // Fallback for older browsers or rigid iframe contexts
        const offset = 80; 
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link detection based on section scroll positions
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const id = link.href.slice(1);
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#04020a]/95 backdrop-blur-md border-b border-purple-500/10 py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#inicio" onClick={(e) => handleNavLinkClick(e, '#inicio')} className="flex items-center gap-2 group">
            {/* Logo vector icon representing Nocturna lotus */}
            <div className="relative w-8 h-8 flex items-center justify-center bg-purple-950/20 rounded-lg border border-purple-500/15 overflow-hidden group-hover:border-purple-500/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Sparkles className="w-3.5 h-3.5 text-purple-400 group-hover:text-purple-300 transform group-hover:scale-105 transition-transform duration-300" />
            </div>
            <span className="font-display font-medium text-base tracking-wider text-white">
              NOCTURNA <span className="text-purple-400 font-extrabold">STUDIO</span>
            </span>
          </a>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.name}
                  id={`nav-link-${id}`}
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className={`px-3 py-2 text-xs font-semibold uppercase tracking-widest transition-colors relative duration-200 ${
                    isActive ? 'text-purple-300' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-purple-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action Button - Desktop */}
          <div className="hidden md:block">
            <button
              id="cta-solicitar-diseno"
              onClick={() => onOpenOrderModal()}
              className="flex items-center gap-2 bg-[#0d0a1b] hover:bg-purple-950/50 text-white font-display font-semibold text-xs uppercase tracking-widest px-4.5 py-2.5 rounded-lg transition-all duration-300 border border-purple-500/20 hover:border-purple-500/40 shadow-sm transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Solicitar Diseño
            </button>
          </div>

          {/* Burger menu trigger - Mobile */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Slide-out Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden bg-[#04020a]/95 border-b border-purple-950/40 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                    className={`block px-3 py-3 rounded-md text-xs font-semibold uppercase tracking-widest transition-colors ${
                      isActive
                        ? 'bg-purple-950/20 text-purple-300 border-l border-purple-500'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="pt-4 px-3">
                <button
                  id="cta-mobile-solicitar-diseno"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenOrderModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#0d0a1b] text-white font-display font-semibold text-xs uppercase tracking-widest py-3 rounded-lg border border-purple-500/25"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Solicitar Diseño
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
