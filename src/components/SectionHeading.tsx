interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ label, title, description }: SectionHeadingProps) => {
  return (
    <div className="text-center mb-16">
      <span className="inline-block px-4 py-1.5 text-xs font-mono tracking-wider uppercase text-primary bg-accent-soft/60 rounded-full border border-border mb-4">
        {label}
      </span>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-foreground tracking-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
