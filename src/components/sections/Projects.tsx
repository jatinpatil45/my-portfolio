import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  TrendingUp,
  LayoutDashboard,
  Sparkles,
  Pause,
  Play,
} from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

interface ProjectItem {
  number: string;
  title: string;
  description: string;
  tech: string[];
  category: string;
  featured: boolean;
  github?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  previewType?: 'sales' | 'mern' | 'portfolio';
}

const ProjectPreviewArt = ({ type }: { type?: ProjectItem['previewType'] }) => {
  switch (type) {
    case 'sales':
      return (
        <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-surface to-background-secondary/75">
          <div className="flex items-center justify-between pb-3 border-b border-border/80">
            <div className="flex items-center gap-2 text-primary">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono uppercase tracking-[0.16em]">
                Linear Regression Model
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-accent-soft/80 text-primary text-[10px] font-mono">
              90%+ Accuracy
            </span>
          </div>

          <div className="my-4 flex-1 min-h-[150px] rounded-xl bg-surface border border-border p-4 flex items-center justify-center">
            <svg viewBox="0 0 340 150" className="w-full h-full max-h-[160px]" aria-hidden="true">
              {/* Grid lines */}
              <line x1="24" y1="30" x2="320" y2="30" stroke="hsl(var(--border))" strokeWidth="1" />
              <line x1="24" y1="75" x2="320" y2="75" stroke="hsl(var(--border))" strokeWidth="1" />
              <line x1="24" y1="120" x2="320" y2="120" stroke="hsl(var(--border))" strokeWidth="1" />
              {/* Confidence band */}
              <polygon
                points="32,116 312,24 312,48 32,128"
                fill="rgba(184, 92, 56, 0.14)"
              />
              {/* Regression line */}
              <line x1="32" y1="122" x2="312" y2="36" stroke="#B85C38" strokeWidth="2.5" strokeLinecap="round" />
              {/* Scatter data points */}
              {[
                [48, 118],
                [84, 102],
                [118, 99],
                [152, 82],
                [188, 76],
                [222, 62],
                [262, 54],
                [296, 40],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="4" fill="#252521" stroke="#FCFAF6" strokeWidth="1.5" />
              ))}
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground pt-2 border-t border-border/70">
            <span>Q1 · Q2 · Q3 · Q4 Forecast</span>
            <span>Python · Pandas</span>
          </div>
        </div>
      );

    case 'mern':
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-surface via-background to-accent-soft/35">
          <div className="flex items-center justify-between pb-3 border-b border-border/80">
            <div className="flex items-center gap-2 text-primary">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono uppercase tracking-[0.16em]">
                Admin Analytics
              </span>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">Live Updates</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-4 flex-1 items-end">
            <div className="col-span-4 h-full rounded-xl bg-surface border border-border p-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="h-2 w-14 rounded bg-primary/70" />
                <div className="h-2 w-10 rounded bg-border" />
                <div className="h-2 w-12 rounded bg-border" />
              </div>
              <div className="h-6 rounded-md bg-background-secondary" />
            </div>

            <div className="col-span-8 h-full rounded-xl bg-surface border border-border p-3.5 flex flex-col justify-between">
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="rounded-lg bg-background p-2 border border-border/70">
                  <div className="h-1.5 w-10 rounded bg-muted-foreground/30 mb-1.5" />
                  <div className="h-3 w-12 rounded bg-foreground/20" />
                </div>
                <div className="rounded-lg bg-accent-soft/55 p-2 border border-border/70">
                  <div className="h-1.5 w-10 rounded bg-primary/50 mb-1.5" />
                  <div className="h-3 w-12 rounded bg-primary/80" />
                </div>
              </div>
              <div className="flex items-end gap-2 h-16 pt-2">
                {[42, 68, 54, 88, 64, 96, 78].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t-sm ${
                      i === 5 ? 'bg-primary' : 'bg-background-secondary border border-border/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground pt-2 border-t border-border/70">
            <span>MongoDB · Express · React · Node</span>
            <span>Chart.js</span>
          </div>
        </div>
      );

    case 'portfolio':
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-background-secondary/80 via-surface to-background">
          <div className="flex items-center justify-between pb-3 border-b border-border/80">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono uppercase tracking-[0.16em]">
                Motion System
              </span>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">TypeScript</span>
          </div>

          <div className="my-4 flex-1 rounded-xl bg-surface border border-border p-4 flex flex-col justify-between">
            <p className="font-serif text-2xl text-foreground leading-tight">
              Interactive <em className="italic text-primary">Portfolio</em> Engine
            </p>
            <svg viewBox="0 0 240 60" className="w-full h-14 mt-3" aria-hidden="true">
              <path
                d="M 8 50 C 65 50, 80 10, 145 18 C 185 23, 205 10, 232 10"
                fill="none"
                stroke="#B85C38"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="8" cy="50" r="3.5" fill="#252521" />
              <circle cx="145" cy="18" r="3.5" fill="#B85C38" />
              <circle cx="232" cy="10" r="3.5" fill="#252521" />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground pt-2 border-t border-border/70">
            <span>Framer Motion · Tailwind CSS</span>
            <span>Web</span>
          </div>
        </div>
      );

    default:
      return null;
  }
};

const Projects = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);

  const projects: ProjectItem[] = [
    {
      number: '01',
      title: 'AI Study Assistant (StudyMate AI)',
      description:
        'Intelligent study platform helping students learn smarter with PDF document Q&A, page-cited AI explanations, structured smart notes, and interactive practice quizzes.',
      tech: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Gemini AI'],
      category: 'AI/ML',
      featured: true,
      github: 'https://github.com/jatinpatil45/ai-study-assistant',
      liveUrl: 'https://studymate-ai-nine-tau.vercel.app',
      image: '/images/project-studymate-ai.png',
      imageAlt: 'StudyMate AI — Your personal AI study assistant live web app screenshot',
    },
    {
      number: '02',
      title: 'AI Web Clone Builder',
      description:
        'AI-powered SaaS platform that transforms text prompts or images into complete multi-page websites with real-time chat refinement, live previews, and project tracking.',
      tech: ['React', 'Tailwind CSS', 'Firebase', 'Gemini AI'],
      category: 'Full Stack',
      featured: true,
      github: 'https://github.com/jatinpatil45/Ai-Web-clone-builder',
      liveUrl: 'https://ai-clone-builder.vercel.app',
      image: '/images/project-ai-clone-builder.png',
      imageAlt: 'AI Web Clone Builder — Next Generation AI Website Builder live screenshot',
    },
    {
      number: '03',
      title: 'CivicPulse',
      description:
        'Community-driven public issue reporting, prioritization, and civic resolution platform with interactive OpenStreetMap geolocation, explainable 100-point priority scoring, duplicate suggestions, and real-time Firebase tracking.',
      tech: ['React', 'Tailwind CSS', 'Firebase', 'React Leaflet', 'OpenStreetMap'],
      category: 'Full Stack',
      featured: true,
      github: 'https://github.com/jatinpatil45/CivicPluse',
      liveUrl: 'https://civicpluse-mu.vercel.app',
      image: '/images/project-civicpulse.jpg',
      imageAlt: 'CivicPulse — Report. Prioritize. Resolve. live web platform screenshot',
    },
    {
      number: '04',
      title: 'AI-Powered Sales Forecaster',
      description:
        'Machine learning model using Linear Regression to predict quarterly sales trends with 90%+ accuracy.',
      tech: ['Python', 'Pandas', 'Linear Regression', 'Matplotlib'],
      category: 'AI/ML',
      featured: false,
      previewType: 'sales',
    },
    {
      number: '05',
      title: 'MERN Stack Dashboard',
      description:
        'Sleek administrative dashboard with live data visualization and real-time updates.',
      tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      category: 'Full Stack',
      featured: false,
      previewType: 'mern',
    },
    {
      number: '06',
      title: 'Portfolio Engine',
      description:
        'This animated portfolio showcasing modern web development with stunning cyberpunk aesthetics.',
      tech: ['React', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
      category: 'Web',
      featured: false,
      previewType: 'portfolio',
    },
  ];

  const featuredProjects = projects.slice(0, 3);
  const moreProjects = projects.slice(3);

  return (
    <section
      id="projects"
      className="relative py-28 md:py-36 overflow-hidden bg-background-secondary/40 border-y border-border/80"
    >
      {/* Subtle Ambient Editorial Accents */}
      <div
        aria-hidden="true"
        className="absolute top-20 right-[-8rem] w-[30rem] h-[30rem] rounded-full orb-primary"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-24 left-[-8rem] w-[30rem] h-[30rem] rounded-full orb-secondary"
      />

      <div className="container relative z-10 px-6 max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-16 border-b border-border">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                  Selected Works · 01 — 06
                </span>
                <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] text-foreground">
                Featured <em className="italic text-primary">Work.</em>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-sm lg:ml-auto">
                A showcase of projects spanning AI/ML, full-stack development, and data
                science.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* FEATURED ALTERNATING LARGE SHOWCASE (01, 02, 03) — LEFT-TO-RIGHT SCROLL GLIDE */}
        <div className="space-y-20 md:space-y-24 mb-24">
          {featuredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.title}
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, x: -72 },
                      whileInView: { opacity: 1, x: 0 },
                      viewport: { once: true, amount: 0.15 },
                      transition: {
                        duration: 0.72,
                        delay: 0.06,
                        ease: [0.22, 1, 0.36, 1] as const,
                      },
                    })}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Large Project Preview Frame (7 cols) */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative rounded-[1.5rem] bg-surface border border-border overflow-hidden shadow-[0_18px_46px_rgba(37,37,33,0.07)] group-hover:border-primary/50 group-hover:shadow-[0_24px_56px_rgba(184,92,56,0.12)] transition-all duration-500">
                    <div className="min-h-[300px] sm:aspect-[16/10] w-full overflow-hidden flex bg-background-secondary">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full flex-1 transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                          <ProjectPreviewArt type={project.previewType} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Editorial Narrative & Metadata (5 cols) */}
                <motion.div
                  {...(prefersReducedMotion
                    ? {}
                    : {
                        initial: { opacity: 0, x: -36 },
                        whileInView: { opacity: 1, x: 0 },
                        viewport: { once: true, amount: 0.2 },
                        transition: {
                          duration: 0.65,
                          delay: 0.16,
                          ease: [0.22, 1, 0.36, 1] as const,
                        },
                      })}
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-border/80">
                    <span className="font-serif text-4xl text-primary leading-none">
                      {project.number}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] bg-accent-soft/70 text-primary border border-border">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-foreground leading-tight mb-4 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-[15.5px] leading-[1.75] mb-6">
                    {project.description}
                  </p>

                  {/* Technology Labels */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono rounded-full bg-surface text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Clear Live Demo & GitHub Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase tracking-wider hover:bg-primary-hover hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface text-foreground border border-border text-xs font-mono uppercase tracking-wider hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>

        {/* MORE PROJECTS — CONTINUOUS LEFT-TO-RIGHT SCROLLING SHOWCASE (04, 05, 06) */}
        <ScrollReveal direction="right" delay={0.08}>
          <div className="flex items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-4 flex-1">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary whitespace-nowrap">
                More Projects
              </span>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>

            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setIsMarqueePaused((prev) => !prev)}
                aria-label={isMarqueePaused ? 'Resume project scroll' : 'Pause project scroll'}
                aria-pressed={isMarqueePaused}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-[11px] font-mono text-muted-foreground hover:border-primary hover:text-primary transition-colors shrink-0"
              >
                {isMarqueePaused ? (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            )}
          </div>
        </ScrollReveal>

        {prefersReducedMotion ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {moreProjects.map((project) => (
              <article
                key={project.title}
                className="group h-full rounded-[1.5rem] bg-surface border border-border overflow-hidden flex flex-col shadow-[0_14px_36px_rgba(37,37,33,0.05)] hover:border-primary/50 transition-all duration-500"
              >
                <div className="min-h-[245px] border-b border-border overflow-hidden flex">
                  <div className="w-full flex-1">
                    <ProjectPreviewArt type={project.previewType} />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <span className="font-serif text-3xl text-primary leading-none">
                        {project.number}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] bg-background-secondary text-muted-foreground border border-border">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground leading-tight mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-background text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            className="group/marquee relative -mx-6 px-6 sm:mx-0 sm:px-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] py-2"
            aria-label="Scrolling projects showcase"
          >
            <div
              className="flex w-max animate-infinite-scroll-ltr group-hover/marquee:[animation-play-state:paused] focus-within:[animation-play-state:paused] transform-gpu"
              style={{
                animationPlayState: isMarqueePaused ? 'paused' : undefined,
              }}
            >
              {/* Track Set 1 */}
              <div className="flex shrink-0">
                {moreProjects.map((project) => (
                  <div
                    key={`ltr-1-${project.title}`}
                    className="w-[310px] sm:w-[390px] lg:w-[440px] pr-6 shrink-0"
                  >
                    <article className="group h-full rounded-[1.5rem] bg-surface border border-border overflow-hidden flex flex-col shadow-[0_14px_36px_rgba(37,37,33,0.05)] hover:border-primary/55 hover:-translate-y-1 transition-all duration-500">
                      <div className="min-h-[250px] border-b border-border overflow-hidden flex">
                        <div className="w-full flex-1 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                          <ProjectPreviewArt type={project.previewType} />
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-3.5">
                            <span className="font-serif text-3xl text-primary leading-none">
                              {project.number}
                            </span>
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] bg-background-secondary text-muted-foreground border border-border">
                              {project.category}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl sm:text-3xl text-foreground leading-tight mb-3 group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </h3>

                          <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-background text-foreground border border-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              {/* Track Set 2 (Seamless Duplicate for Left-to-Right Loop) */}
              <div className="flex shrink-0" aria-hidden="true">
                {moreProjects.map((project) => (
                  <div
                    key={`ltr-2-${project.title}`}
                    className="w-[310px] sm:w-[390px] lg:w-[440px] pr-6 shrink-0"
                  >
                    <article className="group h-full rounded-[1.5rem] bg-surface border border-border overflow-hidden flex flex-col shadow-[0_14px_36px_rgba(37,37,33,0.05)] hover:border-primary/55 hover:-translate-y-1 transition-all duration-500">
                      <div className="min-h-[250px] border-b border-border overflow-hidden flex">
                        <div className="w-full flex-1 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                          <ProjectPreviewArt type={project.previewType} />
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-3.5">
                            <span className="font-serif text-3xl text-primary leading-none">
                              {project.number}
                            </span>
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] bg-background-secondary text-muted-foreground border border-border">
                              {project.category}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl sm:text-3xl text-foreground leading-tight mb-3 group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </h3>

                          <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-background text-foreground border border-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
