import { useSyncExternalStore } from 'react';
let s = { pass: '', cls: '', shake: '' };
const empty = s, subs = new Set();
const sub = (f) => { subs.add(f); return () => subs.delete(f); };
export const choose = (p) => { s = { ...s, ...p }; subs.forEach((f) => f()); };
export const useChoice = () => useSyncExternalStore(sub, () => s, () => empty);
export const go = (id) => { const el = document.getElementById(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { duration: 1.3 }) : el.scrollIntoView(); };
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
