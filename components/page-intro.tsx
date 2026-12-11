interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: PageIntroProps): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-kader-navy py-16 text-white sm:py-20">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/3 border-r border-white/10 md:block" />
      <div className="container-shell relative">
        <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-kader-yellow">
          <span className="h-px w-8 bg-kader-yellow" />
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-3xl font-bold leading-[1.45] sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
          {description}
        </p>
      </div>
      <div className="absolute bottom-0 right-0 h-1.5 w-24 bg-kader-yellow" />
    </section>
  );
}
