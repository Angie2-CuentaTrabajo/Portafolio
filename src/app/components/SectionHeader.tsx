type SectionHeaderProps = {
  id?: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
};

/** Título a la izquierda y descripción a la derecha en escritorio; apilados en móvil. */
export function SectionHeader({ id, title, description, tone = 'light' }: SectionHeaderProps) {
  const isDark = tone === 'dark';

  return (
    <div className="mb-12 grid gap-5 lg:mb-16 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
      <h2
        id={id}
        className={`font-display text-balance text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.02] ${
          isDark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-xl text-lg leading-8 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>{description}</p>
      )}
    </div>
  );
}
