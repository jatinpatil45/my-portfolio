import { useState, FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Send,
  MapPin,
  Mail,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_ADDRESS = 'jatinpatil2233@gmail.com';

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactMethods = [
    {
      icon: (props: { className?: string }) => <Mail className={props.className || ''} />,
      label: 'Email',
      value: EMAIL_ADDRESS,
      href: `mailto:${EMAIL_ADDRESS}`,
    },
    {
      icon: (props: { className?: string }) => (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
          alt="GitHub"
          className={`dark:invert ${props.className || ''}`}
        />
      ),
      label: 'GitHub',
      value: 'github.com/jatinpatil45',
      href: 'https://github.com/jatinpatil45',
    },
    {
      icon: (props: { className?: string }) => (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg"
          alt="LinkedIn"
          className={props.className || ''}
        />
      ),
      label: 'LinkedIn',
      value: 'Jatin Patil',
      href: 'https://linkedin.com/in/jatin-patil-b75146376',
    },
  ];

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, nextVal: string) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus('submitting');

    const mailSubject = encodeURIComponent(
      values.subject.trim() || `Portfolio Inquiry from ${values.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Jatin,\n\n${values.message.trim()}\n\nBest,\n${values.name.trim()}\n${values.email.trim()}`
    );

    const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${mailSubject}&body=${mailBody}`;

    window.setTimeout(() => {
      try {
        window.location.href = mailtoUrl;
      } catch {
        // Fallback if browser blocks programmatic mailto navigation
      }
      setStatus('submitted');
    }, 220);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleReset = () => {
    setValues({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      className="relative py-28 md:py-36 overflow-hidden bg-background-secondary/45 border-t border-border/80"
    >
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-[-6rem] w-[28rem] h-[28rem] rounded-full orb-primary"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[-6rem] w-[30rem] h-[30rem] rounded-full orb-mixed"
      />

      <div className="container relative z-10 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT EDITORIAL COLUMN (5 cols) */}
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                  Contact
                </span>
                <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
              </div>

              <h2 className="font-serif text-5xl sm:text-6xl lg:text-[4.1rem] leading-[1.03] text-foreground mb-6">
                Have something{' '}
                <em className="italic text-primary">interesting in mind?</em>
              </h2>

              <p className="text-muted-foreground text-base leading-relaxed max-w-md mb-10">
                Whether it&apos;s an AI-powered application, a full-stack web solution,
                or data-driven insights—let&apos;s collaborate and turn ideas into
                reality.
              </p>

              {/* Direct Contact Channels List */}
              <div className="border-t border-border divide-y divide-border/80 mb-8">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={
                      method.href.startsWith('mailto:')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="group py-4 flex items-center justify-between gap-4 hover:pl-1.5 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-foreground group-hover:border-primary group-hover:text-primary transition-colors duration-300 shrink-0">
                        <method.icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          {method.label}
                        </p>
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                          {method.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" />
                  </a>
                ))}
              </div>

              {/* Location & Direct Email Copy */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Gujarat, India</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-primary" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT EDITORIAL FORM COLUMN (7 cols) */}
          <ScrollReveal direction="right" delay={0.12} className="lg:col-span-7">
            <div className="rounded-[1.75rem] bg-surface border border-border p-7 sm:p-10 shadow-[0_20px_54px_rgba(37,37,33,0.07)]">
              <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-border/80">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
                    Direct Message
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-foreground mt-1">
                    Start a conversation
                  </h3>
                </div>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                >
                  <span>Say Hello</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {status === 'submitted' ? (
                <motion.div
                  {...(prefersReducedMotion
                    ? {}
                    : {
                        initial: { opacity: 0, y: 12 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.35 },
                      })}
                  className="py-10 text-center space-y-4"
                  role="status"
                  aria-live="polite"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-accent-soft/80 border border-primary/30 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-3xl text-foreground">
                    Your email draft is ready
                  </h4>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Your mail app should open with your message addressed to{' '}
                    <span className="text-foreground font-medium">{EMAIL_ADDRESS}</span>.
                    You can also email directly or copy the address anytime.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase tracking-wider hover:bg-primary-hover transition-colors"
                    >
                      Send Another Message
                    </button>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="px-6 py-2.5 rounded-full bg-background border border-border text-foreground text-xs font-mono uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
                    >
                      Open Mail App
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Field */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
                      >
                        Name <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-background text-foreground placeholder:text-muted-foreground/70 border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                          errors.name
                            ? 'border-destructive focus:border-destructive'
                            : 'border-border focus:border-primary'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-destructive"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
                      >
                        Email <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-background text-foreground placeholder:text-muted-foreground/70 border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                          errors.email
                            ? 'border-destructive focus:border-destructive'
                            : 'border-border focus:border-primary'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-destructive"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      placeholder="Project collaboration, internship, or hello"
                      className="w-full px-4 py-3 rounded-xl bg-background text-foreground placeholder:text-muted-foreground/70 border border-border text-sm transition-all duration-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
                    >
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Tell me about what you're building or how we can work together..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`w-full px-4 py-3 rounded-xl bg-background text-foreground placeholder:text-muted-foreground/70 border text-sm resize-y transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                        errors.message
                          ? 'border-destructive focus:border-destructive'
                          : 'border-border focus:border-primary'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-destructive"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-muted-foreground">
                      Composes a direct email to{' '}
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="text-foreground underline decoration-border hover:text-primary hover:decoration-primary transition-colors"
                      >
                        {EMAIL_ADDRESS}
                      </a>
                    </p>

                    <motion.button
                      type="submit"
                      disabled={status === 'submitting'}
                      whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium tracking-wide hover:bg-primary-hover disabled:opacity-60 transition-all duration-300 shadow-[0_10px_24px_rgba(184,92,56,0.2)] hover:shadow-[0_14px_28px_rgba(152,71,45,0.28)]"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {status === 'submitting' ? 'Preparing...' : 'Send Message'}
                      </span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
