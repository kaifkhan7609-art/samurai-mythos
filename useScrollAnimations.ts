import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  const scrollProgress = useRef(0);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgress.current = self.progress;
      },
    });

    // Generic reveal: any element with data-reveal fades/rises into place once,
    // and the katana-slash divider elements wipe open as they enter view.
    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    const triggers: ScrollTrigger[] = [];

    reveals.forEach((el) => {
      const anim = gsap.fromTo(
        el,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        },
      );
      if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
    });

    // Parallax: elements move at a fraction of scroll speed set via data-speed
    // (e.g. data-speed="0.3" drifts slower than the page, "-0.2" drifts opposite).
    const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]');
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.speed || '0.2');
      const anim = gsap.to(el, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
      if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
    });

    const slashes = gsap.utils.toArray<HTMLElement>('[data-slash]');
    slashes.forEach((el) => {
      const anim = gsap.fromTo(
        el,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.9,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      );
      if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
    });

    return () => {
      st.kill();
      triggers.forEach((t) => t.kill());
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return scrollProgress;
}
