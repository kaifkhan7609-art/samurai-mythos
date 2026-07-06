export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] w-full flex items-end md:items-center overflow-hidden">
      {/* vertical kanji running along the right edge — echoes traditional tategaki reading direction */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 text-vertical font-display text-gold-dim/60 text-sm tracking-[0.5em]">
        武士道とは死ぬ事と見付けたり
      </div>

      <div className="relative z-10 px-6 md:px-12 pb-16 md:pb-0 max-w-4xl">
        <p data-reveal className="font-body text-xs md:text-sm tracking-widest2 uppercase text-crimson-bright mb-4">
          A Cinematic Myth in Three Movements
        </p>
        <h1 data-reveal className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-moon">
          MONO
          <br />
          <span className="text-gold-bright">NOFU</span>
        </h1>
        <p data-reveal className="mt-6 max-w-lg font-body text-base md:text-lg text-moon/70 leading-relaxed">
          Beneath a bleeding moon, a lone warrior stands between the living world and the realm of
          spirits. This is the way of the blade — honor drawn from steel, and steel drawn from
          silence.
        </p>
        <div data-reveal className="mt-9 flex items-center gap-6">
          <a
            href="#jo"
            className="inline-flex items-center gap-3 bg-crimson hover:bg-crimson-bright transition-colors px-7 py-3 font-body text-sm tracking-widest2 uppercase text-moon"
          >
            Begin the Legend
          </a>
          <span className="font-mono text-xs text-steel-dim">Scroll ↓</span>
        </div>
      </div>

      <div className="absolute inset-0 vignette pointer-events-none" />
    </section>
  );
}
