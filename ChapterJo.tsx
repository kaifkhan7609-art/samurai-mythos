export default function ChapterJo() {
  return (
    <section id="jo" className="relative min-h-screen py-32 px-6 md:px-12 grain">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4" data-parallax data-speed="-0.15">
          <span className="font-display text-8xl text-crimson-dim/40 select-none">序</span>
          <p className="font-body text-xs tracking-widest2 uppercase text-steel-dim mt-2">Chapter One — Jo, the Beginning</p>
        </div>

        <div className="md:col-span-8">
          <h2 data-reveal className="font-display text-4xl md:text-5xl text-moon leading-tight">
            Before the sword, there was silence.
          </h2>
          <p data-reveal className="mt-6 font-body text-moon/70 leading-relaxed max-w-xl">
            In the age before names, the mountain spirits carved the first blade from a fallen
            star and gave it to no one — for a blade given freely is a blade without honor. It
            was found instead, buried beneath a thousand years of snow, by a ronin with nothing
            left to lose but his word.
          </p>
          <p data-reveal className="mt-4 font-body text-moon/70 leading-relaxed max-w-xl">
            He carried it in silence for a decade, through seven provinces, speaking to no one of
            what he bore. Bushidō does not begin with the swing of a blade. It begins with the
            discipline to leave it sheathed.
          </p>

          <dl data-reveal className="mt-10 grid grid-cols-3 gap-6 max-w-lg font-mono text-moon">
            <div>
              <dt className="text-2xl text-gold-bright">七</dt>
              <dd className="text-[11px] tracking-widest2 uppercase text-steel-dim mt-1">Virtues of Bushidō</dd>
            </div>
            <div>
              <dt className="text-2xl text-gold-bright">十年</dt>
              <dd className="text-[11px] tracking-widest2 uppercase text-steel-dim mt-1">Years Unsheathed</dd>
            </div>
            <div>
              <dt className="text-2xl text-gold-bright">一</dt>
              <dd className="text-[11px] tracking-widest2 uppercase text-steel-dim mt-1">Cut, When It Came</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
