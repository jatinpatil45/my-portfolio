import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';
import SectionHeading from '../SectionHeading';
import { Award, X } from 'lucide-react';

interface CertificationCard {
  id: number;
  title: string;
  organization: string;
  image: string;
  alt: string;
  date?: string;
  certificateId?: string;
  verificationUrl?: string;
  duration?: string;
}

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationCard | null>(null);
  const certifications: CertificationCard[] = [
    {
      id: 1,
      title: 'Complete 2025 Python Bootcamp: Learn Python from Scratch',
      organization: 'CodeWithHarry',
      image: '/images/cert-python-bootcamp.jpg',
      alt: 'Python Bootcamp Certificate',
      date: 'January 4, 2026',
      certificateId: 'CWH-COMPLETE-PYTHON-BOOTCAMP-LEARN-PYTHON-FROM-SCRATCH-FHH3OS1Z',
    },
    {
      id: 2,
      title: 'Build a Computer Vision App with Azure Cognitive Services',
      organization: 'Microsoft Learn',
      image: '/images/cert-azure-vision.jpg',
      alt: 'Azure Cognitive Services Certificate',
      date: 'September 20, 2024',
      certificateId: '3Z8ZHH1SOHC7',
      verificationUrl: 'https://coursera.org/verify/3Z8ZHH1SOHC7',
    },
    {
      id: 3,
      title: 'Java Bootcamp',
      organization: 'LetsUpgrade',
      image: '/images/cert-java-bootcamp.png',
      alt: 'Java Bootcamp Certificate',
      date: 'February 22, 2026',
      certificateId: 'LUEJAVAFEB126163',
      verificationUrl: 'https://www.letsupgrade.in/verify',
      duration: 'Feb 19–21, 2026 (3 Days)',
    },
    {
      id: 4,
      title: 'JavaScript Bootcamp',
      organization: 'LetsUpgrade',
      image: '/images/cert-javascript-bootcamp.png',
      alt: 'JavaScript Bootcamp Certificate',
      date: 'February 22, 2026',
      certificateId: 'LUEJSFEB126199',
      verificationUrl: 'https://www.letsupgrade.in/verify',
      duration: 'Feb 11–13, 2026 (3 Days)',
    },
    {
      id: 5,
      title: 'The Ultimate Job Ready Data Science Course',
      organization: 'CodeWithHarry',
      image: '/images/certificate.png',
      alt: 'Data Science Course Completion Certificate',
      date: 'February 20, 2026',
      certificateId: 'CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-FHHg0SiZ',
    },
    {
      id: 6,
      title: 'Use AI as a Creative or Expert Partner',
      organization: 'Google (via Coursera)',
      image: '/images/cert-coursera-google-ai.png',
      alt: 'Use AI as a Creative or Expert Partner Certificate',
      date: 'August 28, 2026',
      certificateId: 'CV3CNZVQY6KG',
      verificationUrl: 'https://coursera.org/verify/CV3CNZVQY6KG',
    },
    {
      id: 7,
      title: 'Foundation Course on AI Readiness',
      organization: 'IICT & AI Skills House (Google & YouTube)',
      image: '/images/cert-iict-ai-readiness.png',
      alt: 'Foundation Course on AI Readiness Certificate',
      date: 'September 9, 2026',
      certificateId: 'IICT-15082662071',
    },
    {
      id: 8,
      title: 'Ultimate Web Development Course 2026 - Build Modern Websites',
      organization: 'CodeWithHarry',
      image: '/images/cert-web-dev-2026.png',
      alt: 'Ultimate Web Development Course 2026 Certificate',
      date: 'November 7, 2026',
      certificateId: 'CWH-THE-ULTIMATE-WEB-DEV-COURSE-FHH3OS1Z',
    },
    {
      id: 9,
      title: 'Machine Learning Using Python',
      organization: 'Simplilearn SkillUp',
      image: '/images/cert-simplilearn-ml-python.png',
      alt: 'Machine Learning Using Python Certificate',
      date: 'May 27, 2026',
      certificateId: '10275986',
    },
  ];

  return (
    <section id="certifications" className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 -right-16 w-[28rem] h-[28rem] rounded-full orb-secondary" />

      <div className="container relative z-10 px-6">
        <ScrollReveal>
          <SectionHeading
            label="Certifications"
            title="Professional Credentials"
            description="Industry-recognized certifications demonstrating expertise in AI/ML, web development, and cloud technologies"
          />
        </ScrollReveal>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={0.1 + index * 0.05}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative h-full cursor-pointer"
                onClick={() => setSelectedCert(cert)}
              >
                {/* Card Container */}
                <div className="relative rounded-2xl overflow-hidden glass-card p-4 h-full flex flex-col hover:glow-cyan transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-card/50">
                    <img
                      src={cert.image}
                      alt={cert.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        // Fallback for missing images
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {/* Fallback Icon */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-soft/45 to-background-secondary/70">
                      <Award className="w-12 h-12 text-primary/45" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    {/* Title */}
                    <h3 className="text-lg font-semibold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors duration-300">
                      {cert.title}
                    </h3>

                    {/* Organization */}
                    <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                      <span className="inline-block w-2 h-2 rounded-full bg-primary" />
                      <p className="text-sm text-muted-foreground font-mono">
                        {cert.organization}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover glow indicator */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 glow-purple pointer-events-none" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Call to action */}
        <ScrollReveal delay={0.5}>
          <div className="mt-16 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground text-sm font-mono mb-4"
            >
              More certifications coming soon...
            </motion.p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-6 py-2.5 glass-card rounded-full text-primary font-mono text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              Get In Touch →
            </motion.a>
          </div>
        </ScrollReveal>

        {/* Modal/Lightbox */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {selectedCert && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedCert(null)}
                  className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-4xl max-h-[90vh] bg-surface rounded-2xl overflow-hidden border border-border shadow-2xl"
                  >
                    {/* Close Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close certificate preview"
                      className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-background/85 hover:bg-background border border-border transition-colors"
                    >
                      <X className="w-5 h-5 text-foreground" />
                    </motion.button>

                    {/* Content */}
                    <div className="h-full flex flex-col md:flex-row">
                      {/* Image Section */}
                      <div className="w-full md:w-2/3 relative flex items-center justify-center bg-background-secondary/60 p-6">
                        <img
                          src={selectedCert.image}
                          alt={selectedCert.alt}
                          className="relative z-10 w-full h-auto max-h-[70vh] object-contain rounded-xl"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        {/* Fallback for missing image */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <Award className="w-24 h-24 text-primary/25" />
                        </div>
                      </div>

                      {/* Details Section */}
                      <div className="w-full md:w-1/3 p-6 md:p-8 flex flex-col justify-between">
                        <div>
                          <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-2xl md:text-3xl font-bold text-foreground mb-4 pr-10"
                          >
                            {selectedCert.title}
                          </motion.h2>

                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center gap-3">
                              <span className="inline-block w-3 h-3 rounded-full bg-primary" />
                              <p className="text-lg text-muted-foreground font-mono">
                                Issued by: <span className="text-foreground font-semibold">{selectedCert.organization}</span>
                              </p>
                            </div>
                            {selectedCert.date && (
                              <div className="flex items-center gap-3">
                                <span className="inline-block w-3 h-3 rounded-full bg-primary" />
                                <p className="text-lg text-muted-foreground font-mono">
                                  Date: <span className="text-foreground font-semibold">{selectedCert.date}</span>
                                </p>
                              </div>
                            )}
                            {selectedCert.duration && (
                              <div className="flex items-center gap-3">
                                <span className="inline-block w-3 h-3 rounded-full bg-primary" />
                                <p className="text-sm text-muted-foreground font-mono">
                                  Duration: <span className="text-foreground font-semibold">{selectedCert.duration}</span>
                                </p>
                              </div>
                            )}
                            {selectedCert.certificateId && (
                              <div className="flex items-center gap-3">
                                <span className="inline-block w-3 h-3 rounded-full bg-primary" />
                                <p className="text-sm text-muted-foreground font-mono">
                                  ID: <span className="text-foreground font-semibold">{selectedCert.certificateId}</span>
                                </p>
                              </div>
                            )}
                            {selectedCert.verificationUrl && (
                              <div className="flex items-center gap-3">
                                <span className="inline-block w-3 h-3 rounded-full bg-primary" />
                                <p className="text-sm text-muted-foreground font-mono">
                                  Verify: <a href={selectedCert.verificationUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold break-all">{selectedCert.verificationUrl}</a>
                                </p>
                              </div>
                            )}
                            <div className="pt-4 border-t border-border/50">
                              <p className="text-sm text-muted-foreground mb-3">
                                Click the image to view or download the full certificate.
                              </p>
                            </div>
                          </motion.div>
                        </div>

                        {/* Action Button */}
                        <motion.a
                          href={selectedCert.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="mt-6 px-6 py-3 bg-primary hover:bg-primary-hover text-primary-foreground rounded-full font-mono text-sm transition-all duration-300 text-center"
                        >
                          View Full Certificate
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </div>
    </section>
  );
};

export default Certifications;
