interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, dark = false }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span
        className={`inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${
          dark ? 'bg-brand/15 text-brand' : 'bg-brand-soft text-brand-dark'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl font-extrabold leading-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}
        >
          {description}
        </p>
      )}
      <div className="mx-auto mt-6 flex items-center justify-center gap-2" aria-hidden="true">
        <span className={`h-px w-12 ${dark ? 'bg-white/20' : 'bg-line'}`} />
        <span className="h-2 w-2 rotate-45 bg-brand" />
        <span className={`h-px w-12 ${dark ? 'bg-white/20' : 'bg-line'}`} />
      </div>
    </div>
  );
}
