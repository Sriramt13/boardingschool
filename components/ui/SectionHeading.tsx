interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p
          className={`mb-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? 'text-gold-light' : 'text-gold-dark'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl font-semibold leading-tight sm:text-4xl ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-lg ${
            light ? 'text-white/80' : 'text-slate-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
