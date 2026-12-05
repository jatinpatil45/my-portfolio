import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 bg-background border-t border-border">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.03 }}
            className="text-xl font-serif flex items-center gap-1"
          >
            <span className="text-primary font-mono text-base">{'<'}</span>
            <span className="text-foreground">Jatin Patil</span>
            <span className="text-primary font-mono text-base">{'/>'}</span>
          </motion.a>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Built by Jatin Patil © {new Date().getFullYear()}</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/jatinpatil45"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ y: -2, scale: 1.06 }}
              className="transition-all"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                alt="GitHub"
                className="w-5 h-5 dark:invert"
              />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/jatin-patil-b75146376"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -2, scale: 1.06 }}
              className="transition-all"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg"
                alt="LinkedIn"
                className="w-5 h-5"
              />
            </motion.a>
            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={{ y: -2 }}
              className="ml-3 p-2.5 rounded-full bg-surface border border-border text-foreground hover:border-primary hover:text-primary transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
