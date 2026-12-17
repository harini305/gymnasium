'use client';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/data';
export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', k); window.__lenis?.stop();
    return () => { removeEventListener('keydown', k); window.__lenis?.start(); };
  }, [open]);
  const close = () => { window.__lenis?.start(); setOpen(false); };
  return (
    <header className={'head' + (open ? ' is-open' : '')}>
      <a className="logo" href="#home" aria-label="Gymnasium Bali, home" onClick={close}><img src="/img/mark.webp" width="260" height="220" alt="" /><img src="/img/word.webp" width="520" height="103" alt="" /></a>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main">{NAV.map(([id, t]) => <a key={id} href={'#' + id} onClick={close}>{t}</a>)}<a className="btn" href="#membership" onClick={close}>Get a pass</a></nav>
    </header>
  );
}
