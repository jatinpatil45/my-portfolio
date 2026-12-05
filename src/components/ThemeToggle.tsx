import { useEffect, useState, useRef } from 'react';
import { Sun, Moon } from 'lucide-react';

const THEME_KEY = 'portfolio-theme';

const ThemeToggle = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      if (typeof window === 'undefined') return 'light';
      const stored = localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
      return stored === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }

    try {
      btnRef.current?.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    } catch {
      // ignore
    }
  }, [theme]);

  const toggle = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={toggle}
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
      title={theme === 'light' ? 'Switch to warm dark theme' : 'Switch to Ivory theme'}
      className="inline-flex items-center justify-center p-2 rounded-full border border-border bg-surface/80 text-foreground hover:border-primary hover:text-primary transition-colors duration-200"
    >
      {theme === 'light' ? (
        <Moon className="w-4 h-4" />
      ) : (
        <Sun className="w-4 h-4" />
      )}
    </button>
  );
};

export default ThemeToggle;
