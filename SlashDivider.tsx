export default function SlashDivider({ label }: { label: string }) {
  return (
    <div className="relative w-full h-24 md:h-32 flex items-center justify-center overflow-hidden" aria-hidden="true">
      <div
        data-slash
        className="absolute inset-y-1/2 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-steel to-transparent shadow-[0_0_20px_2px_rgba(143,214,255,0.6)]"
      />
      <span className="relative z-10 bg-ink px-6 font-display text-2xl text-gold-dim tracking-widest2">
        {label}
      </span>
    </div>
  );
}
