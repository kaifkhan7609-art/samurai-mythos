export default function ChapterHa() {
  return (
    <section id="ha" className="relative min-h-screen py-32 px-6 md:px-12 grain">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-8 md:order-1 order-2">
          <h2 data-reveal className="font-display text-4xl md:text-5xl text-moon leading-tight">
            Then the yōkai came down from the tree line.
          </h2>
          <p data-reveal className="mt-6 font-body text-moon/70 leading-relaxed max-w-xl">
            They came the way winter comes — not all at once, but in a cold that settles into the
            joints before anyone thinks to name it. Villages went quiet. Shrines were found with
            their bells still swinging and no hand left to have rung them.
          </p>
          <p data-reveal className="mt-4 font-body text-moon/70 leading-relaxed max-w-xl">
            The ronin unsheathed the star-forged blade for the first time beneath the crimson
            moon, and the steel remembered what the sky had forgotten: that it was born to cut
            through darkness, not to rest in it.
          </p>

          <div data-reveal className="mt-10 flex flex-col gap-4 max-w-xl">
            {[
              ['一の太刀', 'First Cut — the warning strike, given to those who might still turn back.'],
              ['二の太刀', 'Second Cut — for those who did not.'],
              ['残心', 'Zanshin — the stillness held after the blade returns to rest.'],
            ].map(([term, desc]) => (
              <div key={term} className="flex gap-4 border-l border-crimson-dim/40 pl-4">
                <span className="font-display text-lg text-crimson-bright w-28 shrink-0">{term}</span>
                <span className="font-body text-sm text-moon/60">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 md:order-2 order-1" data-parallax data-speed="0.2">
          <span className="font-display text-8xl text-crimson-dim/40 select-none">破</span>
          <p className="font-body text-xs tracking-widest2 uppercase text-steel-dim mt-2">Chapter Two — Ha, the Break</p>
        </div>
      </div>
    </section>
  );
}
