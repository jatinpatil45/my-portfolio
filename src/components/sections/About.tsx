import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Code, Sparkles } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

const About = () => {
  const prefersReducedMotion = useReducedMotion();

  const highlights = [
    {
      index: '01',
      icon: Brain,
      label: 'AI/ML Focus',
      value: 'Specializing in Intelligent Systems',
    },
    {
      index: '02',
      icon: Code,
      label: 'Full Stack',
      value: 'React, Node.js, Python',
    },
    {
      index: '03',
      icon: Sparkles,
      label: 'Innovation',
      value: "Building Tomorrow's Solutions",
    },
  ];

  const profileFacts = [
    { label: 'Full Name', value: 'Jatin Narayanbhai Patil' },
    { label: 'Academic Track', value: 'B.E. Computer Engineering' },
    { label: 'Standing', value: '3rd Year · Semester 6' },
    { label: 'University', value: 'UPL University of Sustainable Technology' },
    { label: 'Location', value: 'Gujarat, India' },
  ];

  return (
    <section
      id="about"
      className="relative py-28 md:py-36 overflow-hidden bg-background-secondary/45 border-y border-border/80"
    >
      {/* Subtle Editorial Background Accents */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full orb-primary"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[-6rem] w-[26rem] h-[26rem] rounded-full orb-secondary"
      />

      <div className="container relative z-10 px-6 max-w-7xl mx-auto">
        {/* Magazine Section Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-14 border-b border-border">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                  01 — About Me
                </span>
                <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-5xl sm:text-6xl lg:text-[4.15rem] leading-[1.03] text-foreground">
                Know Who <em className="italic text-primary">I Am.</em>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-sm lg:ml-auto">
                Passionate about transforming ideas into intelligent, scalable solutions.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetrical Two-Column Editorial Spread (Image-Free) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN (5 cols): Profile Dossier + Editorial Pull Quote */}
          <ScrollReveal direction="left" delay={0.08} className="lg:col-span-5">
            <div className="space-y-6">
              {/* Structured Profile Index */}
              <div className="rounded-2xl bg-surface border border-border p-6 sm:p-7 shadow-[0_12px_32px_rgba(37,37,33,0.04)]">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
                    Profile Dossier
                  </p>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    B.E. · Sem 6
                  </span>
                </div>
                <dl className="divide-y divide-border/80">
                  {profileFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                    >
                      <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground shrink-0">
                        {fact.label}
                      </dt>
                      <dd className="text-sm font-medium text-foreground sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Editorial Callout Quote */}
              <blockquote className="pl-5 border-l-2 border-primary bg-surface/80 rounded-r-2xl py-5 pr-5 border-y border-r border-border/60">
                <p className="font-serif italic text-xl sm:text-2xl text-foreground leading-snug">
                  &ldquo;Bridging data science and modern web engineering to create
                  thoughtful, practical software.&rdquo;
                </p>
              </blockquote>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN (7 cols): Expressive Lead & Two-Column Narrative */}
          <ScrollReveal direction="right" delay={0.16} className="lg:col-span-7">
            <div className="space-y-8 lg:pt-1">
              {/* Expressive Editorial Lead Paragraph */}
              <p className="font-serif text-3xl sm:text-4xl lg:text-[2.55rem] leading-[1.22] text-foreground">
                I&apos;m{' '}
                <span className="text-primary italic">Jatin Narayanbhai Patil</span>, a
                passionate B.E. Computer Engineering student at{' '}
                <span className="underline decoration-primary/40 decoration-1 underline-offset-8">
                  UPL University of Sustainable Technology
                </span>{' '}
                (Sem 6).
              </p>

              {/* Hairline Editorial Separator */}
              <div className="flex items-center gap-4">
                <span className="w-12 h-px bg-primary" aria-hidden="true" />
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </div>

              {/* Structured Two-Column Editorial Narrative */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted-foreground text-[15.5px] leading-[1.85]">
                <p>
                  My journey began with web development, crafting interactive experiences
                  with <span className="text-foreground font-medium">React</span> and{' '}
                  <span className="text-foreground font-medium">Node.js</span>. Along the
                  way, the allure of{' '}
                  <span className="text-primary font-medium">artificial intelligence</span>{' '}
                  drew me deeper into the realm of data science and machine learning.
                </p>

                <p>
                  Today, I&apos;m bridging these worlds—building intelligent web
                  applications that leverage the power of AI to solve real-world problems.
                  From predictive health analytics to smart city solutions, I&apos;m
                  passionate about creating technology that makes a difference.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Full-Width 3-Column Editorial Highlight Band */}
        <div className="mt-14 pt-12 border-t border-border/80 grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              {...(prefersReducedMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    whileInView: { opacity: 1, y: 0 },
                    transition: {
                      delay: 0.1 * index,
                      duration: 0.48,
                      ease: [0.22, 1, 0.36, 1] as const,
                    },
                    viewport: { once: true },
                    whileHover: { y: -4 },
                  })}
              className="group p-6 rounded-2xl bg-surface border border-border hover:border-primary/60 transition-all duration-300 shadow-[0_4px_16px_rgba(37,37,33,0.03)] hover:shadow-[0_14px_30px_rgba(184,92,56,0.1)]"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent-soft/65 border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {item.index}
                </span>
              </div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary mb-2">
                {item.label}
              </p>
              <p className="text-base font-medium text-foreground leading-snug">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
