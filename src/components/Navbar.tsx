import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color,box-shadow] duration-200 ${
          isScrolled
            ? 'bg-surface/92 backdrop-blur-md border-b border-border/80 py-3 shadow-[0_6px_24px_rgba(37,37,33,0.05)]'
            : 'bg-background/70 backdrop-blur-sm py-5'
        }`}
      >
        <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.03 }}
            className="text-xl font-serif tracking-tight group shrink-0 flex items-center gap-1"
          >
            <span className="text-primary font-mono text-base group-hover:text-primary-hover transition-colors duration-300">
              {'<'}
            </span>
            <span className="text-foreground text-2xl">JP</span>
            <span className="text-primary font-mono text-base group-hover:text-primary-hover transition-colors duration-300">
              {'/>'}
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
                className="px-3.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </motion.a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle />

            {/* Contact CTA */}
            <motion.a
              href="mailto:jatinpatil2233@gmail.com"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="hidden lg:inline-flex whitespace-nowrap px-5 py-2 text-xs font-mono uppercase tracking-wider text-primary-foreground bg-primary rounded-full hover:bg-primary-hover transition-all duration-300"
            >
              Get In Touch
            </motion.a>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 text-foreground hover:text-primary transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="absolute right-0 top-0 h-full w-3/4 max-w-sm bg-surface border-l border-border p-8 pt-24 shadow-2xl">
              <nav className="flex flex-col gap-5">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-serif text-2xl text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="mt-4 pt-6 border-t border-border">
                  <motion.a
                    href="mailto:jatinpatil2233@gmail.com"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 }}
                    className="block w-full px-6 py-3 text-center font-mono text-xs uppercase tracking-wider text-primary-foreground bg-primary hover:bg-primary-hover rounded-full transition-colors"
                  >
                    Get In Touch
                  </motion.a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
