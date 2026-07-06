import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#jo', label: '序', sub: 'Jo' },
  { href: '#ha', label: '破', sub: 'Ha' },
  { href: '#kyu', label: '急', sub: 'Kyū' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-500 ${
        scrolled ? 'py-3 bg-ink/80 backdrop-blur-md border-b border-gold-dim/20' : 'py-6 bg-transparent'
      }`}
    >
      <a href="#top" className="flex items-baseline gap-2 group">
        <span className="font-display text-xl md:text-2xl tracking-wide text-moon group-hover:text-gold-bright transition-colors">
          武
        </span>
        <span className="font-body text-[11px] tracking-widest2 uppercase text-steel-dim">Mononofu</span>
      </a>

      <nav className="hidden md:flex items-center gap-10">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="group flex items-center gap-2 font-body text-xs tracking-widest2 uppercase text-moon/70 hover:text-gold-bright transition-colors"
          >
            <span className="font-display text-base text-gold-dim group-hover:text-gold transition-colors">{l.label}</span>
            {l.sub}
          </a>
        ))}
      </nav>

      <a
        href="#kyu"
        className="hidden md:inline-flex items-center border border-crimson/60 px-4 py-2 text-[11px] tracking-widest2 uppercase font-body text-moon hover:bg-crimson hover:border-crimson transition-colors"
      >
        Draw the Blade
      </a>
    </header>
  );
}
