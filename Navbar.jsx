import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Why Aamrit', href: '#why-aamrit' },
  { name: 'Our Journey', href: '#journey' },
  { name: 'Flavors', href: '#flavors' },
  { name: 'Nutrition', href: '#nutrition' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background blur toggle on scroll
      setIsScrolled(window.scrollY > 20);

      // Scroll progress indicator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-cream-200 z-[100]">
        <motion.div
          className="h-full bg-gradient-to-r from-mango-500 to-forest-500"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 transition-all duration-300 rounded-2xl ${
          isScrolled
            ? 'glass-panel shadow-lg py-3 px-6'
            : 'bg-transparent py-5 px-4 border-b border-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <span className="font-serif text-2xl font-bold tracking-wider text-bronze-900 group-hover:text-mango-600 transition-colors">
              AAMRIT
            </span>
            <span className="w-2 h-2 rounded-full bg-forest-500 group-hover:scale-150 transition-transform" />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-display text-sm font-medium text-bronze-700 hover:text-mango-600 transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-mango-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <a
              href="#flavors"
              className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-mango-500 to-mango-600 hover:from-mango-600 hover:to-mango-700 text-white font-display text-sm font-semibold py-2.5 px-5 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Flavors</span>
              <ArrowRight size={16} />
            </a>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-bronze-900 hover:bg-cream-100 lg:hidden transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden mt-4 overflow-hidden rounded-xl bg-cream-100/95 backdrop-blur-md border border-cream-200"
            >
              <div className="flex flex-col py-4 px-4 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-display text-base font-semibold text-bronze-800 hover:text-mango-600 hover:bg-cream-200/50 py-2 px-3 rounded-lg transition-all"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#flavors"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 bg-mango-500 hover:bg-mango-600 text-white font-display font-semibold py-3 px-4 rounded-xl transition-all"
                >
                  <span>Order Online</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
