interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
}

export default function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'light' }: SectionHeadingProps) {
  const isCenter = align === 'center';
  const onDark = tone === 'dark';
  return (
    <div className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : ''}`}>
      <p
        className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] ${
          onDark ? 'border-white/25 bg-white/10 text-sky-100' : 'border-ocean/20 bg-ocean/10 text-ocean'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-5 font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl ${
          onDark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${onDark ? 'text-white/75' : 'text-slate-600'}`}>{description}</p>
      )}
    </div>
  );
}
