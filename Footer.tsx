export default function Footer() {
  return (
    <footer className="relative border-t border-gold-dim/15 px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-body text-xs text-steel-dim tracking-wide">
        © {new Date().getFullYear()} Mononofu Studio. A myth retold, not a history recorded.
      </p>
      <div className="flex items-center gap-6 font-body text-xs tracking-widest2 uppercase text-moon/60">
        <a href="#top" className="hover:text-gold-bright transition-colors">
          Top
        </a>
        <a href="#jo" className="hover:text-gold-bright transition-colors">
          序
        </a>
        <a href="#ha" className="hover:text-gold-bright transition-colors">
          破
        </a>
        <a href="#kyu" className="hover:text-gold-bright transition-colors">
          急
        </a>
      </div>
    </footer>
  );
}
