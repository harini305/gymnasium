'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia(), $ = (s) => document.querySelector(s); let lenis = null, dead = false;
    // one handler for every in-page link; scroll-margin-top on the sections is the only offset
    const click = (e) => {
      const a = e.target.closest('a[href^="#"]'), el = a && document.getElementById(a.hash.slice(1)); if (!el) return;
      e.preventDefault(); history.replaceState(null, '', a.hash);
      lenis ? lenis.scrollTo(el, { duration: 1.3 }) : el.scrollIntoView({ block: 'start' });
      el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
    };
    document.addEventListener('click', click);
    mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const l = new Lenis({ lerp: .11 }), tick = (t) => l.raf(t * 1000);
      lenis = window.__lenis = l; l.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null; delete window.__lenis; };
    });
    // header state lives on <html>, so React re-renders never wipe it
    const root = document.documentElement, visit = $('#visit');
    const bar = () => { root.toggleAttribute('data-small', scrollY > 60); root.toggleAttribute('data-away', visit.getBoundingClientRect().top < innerHeight * (innerWidth > 900 ? .4 : -.2)); };
    addEventListener('scroll', bar, { passive: true }); bar();
    const build = () => {
      if (dead) return;
      mm.add({ ok: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)', all: 'all' }, (ctx) => {
        const { ok, wide } = ctx.conditions, head = $('.head');
        const S = (trigger, start = 'top bottom', end = 'bottom top') => ({ trigger, start, end, scrub: .5 });
        if (ok) {
          const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: .5, invalidateOnRefresh: true });
          const IN = ['top bottom', 'top 12%'], vh = (n) => () => innerHeight * n;
          // Home: the three lines part at different speeds while the photo pushes in
          gsap.to('.hero-pic', { yPercent: 16, scale: 1.4, transformOrigin: '70% 30%', ease: 'none', scrollTrigger: S('.hero', 'top top', 'bottom top') });
          gsap.utils.toArray('h1 button').forEach((l, i) => gsap.to(l, { x: () => innerWidth * [-.16, .14, -.08][i], y: vh([.1, .26, .42][i]), ease: 'none', scrollTrigger: scrub('.hero', 'top top', 'bottom top') }));
          gsap.to('.hero-copy > p, .hero-copy > .row', { y: vh(.46), opacity: 0, ease: 'none', scrollTrigger: scrub('.hero', 'top top', 'bottom 40%') });
          // Floor, held: walk towards the sign as the lights come on
          const steps = (h, n, edges) => { let last = 0; return (st) => { let i = 0; while (i < n - 1 && st.progress >= edges[i]) i++; if (i !== last) { last = i; h.dispatchEvent(new CustomEvent('step', { detail: i })); } }; };
          const hold = $('.hold'), pinned = (t) => ({ ...scrub(t, () => 'top top+=' + head.offsetHeight, 'bottom bottom') });
          gsap.timeline({ scrollTrigger: wide ? { ...pinned('.hold'), onUpdate: steps(hold, 3, [.33, .7]) } : S('.floor-pic', 'top 75%', 'bottom 70%') })
            .fromTo('.floor-pic .dark', { scale: 1 }, { scale: .1, ease: 'power3.out', duration: 1 }, 0)
            .to('.floor-pic .dark', { opacity: 0, duration: .16 }, .84)
            .fromTo('.floor-pic .glow', { opacity: 0 }, { opacity: 1, duration: .16 }, .84)
            .fromTo('.floor-pic img', { scale: wide ? 1 : 1.12 }, { scale: wide ? 1.3 : 1, transformOrigin: '51.5% 43%', ease: 'none', duration: 1 }, 0);
          // Zones: cards tip up from lying flat, one after another
          gsap.set('.zgrid .flip', { rotationX: -62, y: 170, scale: .86, transformPerspective: 1100, transformOrigin: '50% 0%' });
          gsap.to('.zgrid .flip', { rotationX: 0, y: 0, scale: 1, stagger: .12, duration: .6, ease: 'power1.out', scrollTrigger: scrub('.zgrid', 'top bottom', wide ? 'top 24%' : 'top -20%') });
          // Fight studio: the photo opens along the logo's slope, the rows jab in from the right
          gsap.fromTo('.fight-bg img', { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: S('.fight') });
          gsap.fromTo('.pads', { clipPath: 'polygon(0% 0%, 8% 0%, -40% 100%, 0% 100%)' }, { clipPath: 'polygon(0% 0%, 148% 0%, 100% 100%, 0% 100%)', ease: 'none', scrollTrigger: scrub('.fight', ...IN) });
          gsap.set('.times li', { x: (i) => 160 + i * 70, opacity: 0 });
          gsap.to('.times li', { x: 0, opacity: 1, stagger: .05, duration: .5, ease: 'power2.out', scrollTrigger: wide ? scrub('.fight', 'top 75%', 'top 12%') : scrub('.times', 'top bottom', 'top 50%') });
          // Recovery: water opens over heat, then the routine runs minute by minute
          gsap.fromTo('.rp.sauna', { xPercent: -45, rotation: -7 }, { xPercent: 0, rotation: 0, ease: 'none', scrollTrigger: scrub('.rec', ...IN) });
          gsap.fromTo('.rp.pool', { clipPath: 'polygon(0% 92%, 100% 70%, 100% 100%, 0% 100%)', yPercent: 26 }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', yPercent: 0, ease: 'none', scrollTrigger: scrub('.rec', 'top 85%', 'top 12%') });
          const fill = gsap.timeline({ scrollTrigger: wide ? { ...pinned('.rec-hold'), onUpdate: steps($('.rec-hold'), 4, [.25, .5, .75]) } : scrub('.bar46', 'top 85%', 'top 25%') });
          gsap.set('.bar46 u', { scaleX: 0 });
          fill.to('.bar46 u', { scaleX: 1, ease: 'none', duration: 1, stagger: 1 }, 0)
            .fromTo('.rp.sauna img', { scale: 1.3, xPercent: -7 }, { scale: 1.08, xPercent: 3, ease: 'none', duration: 4 }, 0)
            .fromTo('.rp.pool img', { scale: 1.06, xPercent: 2 }, { scale: 1.32, xPercent: -8, ease: 'none', duration: 4 }, 0);
          // Bar: shutters open sideways, the video climbs, the macros fill up
          gsap.fromTo('.bp.wide', { clipPath: 'inset(0% 0% 0% 88%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: scrub('.bar-pics', 'top bottom', 'top 22%') });
          gsap.fromTo('.bp.wide img', { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: S('.bar') });
          gsap.fromTo('.bp.tall', { y: vh(wide ? .55 : .12), rotation: 9 }, { y: 0, rotation: 0, ease: 'none', scrollTrigger: scrub('.bar-pics', 'top bottom', 'top 16%') });
          gsap.from('.blends', { xPercent: -35, opacity: 0, ease: 'none', scrollTrigger: scrub('.blends', 'top bottom', 'top 62%') });
          gsap.fromTo('.stack', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(-10% 0% 0% 0%)', ease: 'none', scrollTrigger: scrub('.stack', 'top 92%', 'top 45%') });
          // Membership: lengths slide into line, the passes are dealt from one stack
          gsap.from('.dur button', { x: (i) => (i - 3) * 90, opacity: .2, ease: 'none', scrollTrigger: scrub('.dur', 'top bottom', 'top 45%') });
          if (wide) gsap.from('.tier', { xPercent: (i) => [104, 0, -104][i], y: 150, rotation: (i) => [-12, 0, 12][i], ease: 'none', scrollTrigger: scrub('.mem-grid', 'top bottom', 'top 52%') });
          else gsap.utils.toArray('.tier').forEach((t, i) => gsap.from(t, { xPercent: i % 2 ? 30 : -30, rotation: i % 2 ? 5 : -5, ease: 'none', scrollTrigger: scrub(t, 'top bottom', 'top 62%') }));
          gsap.fromTo('.review', { clipPath: 'inset(70% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: scrub('.review', 'top bottom', 'top 52%') });
          gsap.fromTo('.review img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: scrub('.review', 'top bottom', 'bottom bottom') });
          // Visit: map and form close in like two doors
          gsap.from('.visit iframe', { x: () => -innerWidth * .18, opacity: 0, ease: 'none', scrollTrigger: scrub('.visit iframe', 'top bottom', 'top 58%') });
          gsap.from('.visit form', { x: () => innerWidth * (wide ? .2 : .12), rotationY: -38, transformPerspective: 1400, transformOrigin: '100% 50%', ease: 'none', scrollTrigger: scrub('.visit form', 'top bottom', 'top 28%') });
          // Between sections: a slanted edge leads the next one in, while the last one sinks beneath it
          gsap.utils.toArray('.edge').forEach((e) => gsap.timeline({ scrollTrigger: scrub(e.parentElement, 'top bottom', () => 'top top+=' + head.offsetHeight) }).fromTo(e, { scaleY: 0 }, { scaleY: 1, duration: .4, ease: 'sine.out' }).to(e, { scaleY: 0, duration: .6, ease: 'sine.in' }));
          [['.floor', '.zones h2, .zgrid'], ['.fight', '.pads, .fight-copy'], ['.rec', '.rec-in'], ['.bar', '.bar-pics, .bar-copy'], ['.mem', '.mem-head, .dur, .mem-grid']].forEach(([t, el]) => gsap.to(el, { y: vh(.34), ease: 'none', scrollTrigger: scrub(t, 'bottom bottom', 'bottom top') }));
          // Headings, each with its own arrival. They replay on the way back up.
          const K = {
            sign: (s) => gsap.from(s.chars, { opacity: .08, duration: .12, stagger: { each: .035, from: 'random' }, ease: 'none', paused: true }),
            rise: (s) => gsap.from(s.words, { yPercent: 70, opacity: 0, duration: .8, stagger: .05, ease: 'power3.out', paused: true }),
            punch: (s) => gsap.from(s.words, { scale: 1.7, opacity: 0, duration: .32, stagger: .11, ease: 'power4.in', paused: true }),
            slow: (s) => gsap.from(s.words, { opacity: 0, y: 24, duration: 1.4, stagger: .09, ease: 'sine.out', paused: true }),
            sides: (s) => gsap.from(s.words, { x: (i) => (i % 2 ? 60 : -60), opacity: 0, duration: .8, stagger: .06, ease: 'power3.out', paused: true }),
            count: (s) => gsap.from(s.chars, { yPercent: 60, opacity: 0, duration: .5, stagger: .018, ease: 'back.out(1.6)', paused: true }),
          };
          const sp = [];
          document.querySelectorAll('[data-t]').forEach((h) => {
            const s = SplitText.create(h, { type: 'words,chars', aria: 'auto' }); sp.push(s);
            const a = K[h.dataset.t](s); ScrollTrigger.create({ trigger: h, start: 'top 90%', onEnter: () => a.timeScale(1).play(), onLeaveBack: () => a.timeScale(2).reverse() });
          });
          document.querySelectorAll('.fight-copy > p, .rec-copy > p, .bar-copy > p:not(.note), .mem-head p, .visit-l > p').forEach((p) => {
            sp.push(SplitText.create(p, { type: 'lines', aria: 'none', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { y: 34, opacity: 0, duration: .7, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 92%', toggleActions: 'play none none reverse' } }) }));
          });
          ctx.splits = sp;
        }
        return () => ctx.splits?.forEach((s) => s.revert());
      });
      ScrollTrigger.refresh();
    };
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(build);
    const onload = () => ScrollTrigger.refresh(); addEventListener('load', onload);
    return () => { dead = true; document.removeEventListener('click', click); removeEventListener('load', onload); removeEventListener('scroll', bar); mm.revert(); };
  }, []);
  return null;
}
