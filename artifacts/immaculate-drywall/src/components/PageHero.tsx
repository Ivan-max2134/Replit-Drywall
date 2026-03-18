interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <p className="text-[hsl(214,76%,72%)] font-bold uppercase tracking-widest text-xs mb-3">{eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
          {description}
        </p>
      </div>
    </div>
  );
}
