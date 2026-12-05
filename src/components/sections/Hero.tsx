import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ChevronDown, Mail, MapPin } from 'lucide-react';

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  const socialLinks = [
    {
      icon: (props: { className?: string }) => (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
          alt="GitHub"
          className={`dark:invert ${props.className || ''}`}
        />
      ),
      href: 'https://github.com/jatinpatil45',
      label: 'GitHub',
    },
    {
      icon: (props: { className?: string }) => (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg"
          alt="LinkedIn"
          className={props.className || ''}
        />
      ),
      href: 'https://linkedin.com/in/jatin-patil-b75146376',
      label: 'LinkedIn',
    },
    {
      icon: (props: { className?: string }) => <Mail className={props.className || ''} />,
      href: 'mailto:jatinpatil2233@gmail.com',
      label: 'Email',
    },
  ];

  const disciplines = ['Artificial Intelligence', 'Data Science', 'Software Development'];

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 md:pt-36 pb-10 overflow-hidden bg-background"
    >
      {/* Subtle architectural background geometry */}
      <div className="absolute inset-0 bg-grid opacity-[0.26] pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[-8%] w-[34rem] h-[34rem] rounded-full orb-primary"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-8 -left-24 w-[28rem] h-[28rem] rounded-full orb-secondary"
      />
      {/* Hairline vertical architectural guide on wide screens */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 bottom-0 left-[58.333%] w-px bg-border/55 pointer-events-none"
      />

      <div className="container relative z-10 px-6 max-w-7xl mx-auto flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full py-6 md:py-10">
          {/* LEFT EDITORIAL COLUMN (7 cols) */}
          <div className="lg:col-span-7 lg:pr-10">
            {/* Editorial Eyebrow / Masthead */}
            <motion.div
              {...fadeUp(0.05)}
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <span className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-primary">
                <span className="w-8 h-px bg-primary" aria-hidden="true" />
                Jatin Patil
              </span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground">
                Computer Engineering Student
              </span>
            </motion.div>

            {/* Expressive Display Headline */}
            <motion.h1
              {...fadeUp(0.14)}
              className="font-serif font-normal text-foreground text-5xl sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem] leading-[1.03] tracking-[-0.02em] mb-7"
            >
              Building thoughtful digital experiences through{' '}
              <em className="italic text-primary">code, data &amp; intelligence.</em>
            </motion.h1>

            {/* Editorial Introduction */}
            <motion.p
              {...fadeUp(0.24)}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mb-8"
            >
              I&apos;m <strong className="font-semibold text-foreground">Jatin Patil</strong>, a
              B.E. Computer Engineering student at UPL University of Sustainable Technology exploring
              the craft of intelligent systems—bridging{' '}
              <span className="text-foreground font-medium">AI</span>,{' '}
              <span className="text-foreground font-medium">Data Science</span>, and modern{' '}
              <span className="text-foreground font-medium">Software Development</span>.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.32)}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium tracking-wide hover:bg-primary-hover transition-all duration-300 shadow-[0_10px_24px_rgba(184,92,56,0.22)] hover:shadow-[0_14px_30px_rgba(152,71,45,0.28)] hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-surface text-foreground border border-border text-sm font-medium tracking-wide hover:border-primary hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Hairline Rule + Discipline Index & Socials */}
            <motion.div
              {...fadeUp(0.4)}
              className="pt-7 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              {/* Discipline Focus Tags */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {disciplines.map((item, idx) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground"
                  >
                    <span className="text-primary/80">0{idx + 1}</span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* Existing Social Links */}
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    title={social.label}
                    className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT ASYMMETRICAL VISUAL COLUMN (5 cols) */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 28 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5 lg:pl-8"
          >
            <div className="relative max-w-[390px] mx-auto lg:ml-auto lg:mr-0">
              {/* Minimal Geometric Offset Accent Block */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-full h-full rounded-[1.5rem] border border-primary/35 bg-accent-soft/35 pointer-events-none"
              />
              {/* Subtle geometric terracotta corner mark */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 w-20 h-20 rounded-full border border-border bg-background-secondary/70 pointer-events-none"
              />

              {/* Main Editorial Portrait Card */}
              <div className="relative rounded-[1.5rem] bg-surface border border-border overflow-hidden shadow-[0_24px_60px_rgba(37,37,33,0.1)]">
                {/* Top Folio Bar */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/80 bg-surface">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                    Portfolio · 01
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                    BE · Sem 6
                  </span>
                </div>

                {/* Portrait Image */}
                <div className="relative aspect-[4/4.6] overflow-hidden bg-background-secondary">
                  <img
                    src="/images/profile.jpg?v=2"
                    alt="Jatin Patil"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-foreground/30 via-transparent to-transparent pointer-events-none"
                  />
                </div>

                {/* Editorial Caption Footer */}
                <div className="px-5 py-4 bg-surface border-t border-border/80 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl text-foreground leading-none">
                      Jatin Patil
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      AI/ML · Full Stack · Data Science
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background-secondary/80 border border-border text-[11px] font-mono text-muted-foreground shrink-0">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span>Gujarat, IN</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue in Clean Document Flow */}
      <motion.div
        {...fadeUp(0.5)}
        className="relative z-10 mt-6 flex justify-center"
      >
        <a
          href="#about"
          className="group inline-flex flex-col items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
