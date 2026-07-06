export default function ChapterKyu() {
  return (
    <section id="kyu" className="relative min-h-screen py-32 px-6 md:px-12 flex flex-col justify-center grain">
      <div className="max-w-4xl mx-auto text-center">
        <span data-reveal className="font-display text-8xl text-crimson-dim/40 select-none">急</span>
        <p data-reveal className="font-body text-xs tracking-widest2 uppercase text-steel-dim mt-2 mb-8">
          Chapter Three — Kyū, the Rapid
        </p>
        <h2 data-reveal className="font-display text-4xl md:text-6xl text-moon leading-tight">
          One cut. One truth.
          <br />
          <span className="text-gold-bright">The rest is silence again.</span>
        </h2>
        <p data-reveal className="mt-6 font-body text-moon/70 leading-relaxed max-w-xl mx-auto">
          By dawn the tree line was still, and the crimson moon had paled to grey. The ronin
          cleaned the blade, sheathed it, and walked on without looking back — for a warrior who
          admires his own cut has already lost the next one.
        </p>

        <div data-reveal className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-3 bg-crimson hover:bg-crimson-bright transition-colors px-8 py-3.5 font-body text-sm tracking-widest2 uppercase text-moon"
          >
            Walk the Path Again
          </a>
          <a
            href="#jo"
            className="inline-flex items-center gap-3 border border-gold-dim/50 hover:border-gold text-moon/80 hover:text-gold-bright transition-colors px-8 py-3.5 font-body text-sm tracking-widest2 uppercase"
          >
            Return to Jo
          </a>
        </div>
      </div>
    </section>
  );
}
