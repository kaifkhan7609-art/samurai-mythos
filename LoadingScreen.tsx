import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onDone();
      },
    });
    tl.to(barRef.current, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' })
      .to(ref.current, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '+=0.2');

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center gap-6"
    >
      <span className="font-display text-5xl text-gold-bright animate-flicker">武</span>
      <div className="w-48 h-[2px] bg-gold-dim/20 overflow-hidden">
        <div ref={barRef} className="h-full w-full bg-gold origin-left scale-x-0" />
      </div>
      <p className="font-body text-[10px] tracking-widest2 uppercase text-steel-dim">Sharpening the blade</p>
    </div>
  );
}
