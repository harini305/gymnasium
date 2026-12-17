'use client';
import { useEffect, useRef, useState } from 'react';
import { BLENDS, EXTRAS } from '@/lib/data';
import { choose, go, calm } from '@/lib/store';
import Pic from './Pic';
import Dialog from './Dialog';
export default function Bar() {
  const [a, setA] = useState(1), [all, setAll] = useState(false), [dlg, setDlg] = useState(false);
  const vid = useRef(null);
  useEffect(() => {
    const v = vid.current;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.poster = '/img/barv.webp'; near.disconnect(); } }, { rootMargin: '1200px' }); near.observe(v);
    if (calm()) return () => near.disconnect();
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }); io.observe(v);
    return () => { near.disconnect(); io.disconnect(); };
  }, []);
  const b = BLENDS[a];
  const st = [{ t: 'protein', g: b[2], y: 0 }, { t: 'carbs', g: b[4], y: b[2] }, { t: 'fat', g: b[3], y: b[2] + b[4] }];
  return (
    <section id="bar" className="bar">
      <i className="edge l" /><div className="bar-pics">
        <div className="bp wide"><Pic n="bar" alt="The protein bar under its copper lamps" sizes="60vw" /></div>
        <div className="bp tall"><video ref={vid} src="/video/bar.mp4" muted loop playsInline preload="none" aria-label="A shake being made at the bar" /></div>
      </div>
      <div className="bar-copy">
        <h2 data-t="sides">Your last set ends at the bar</h2>
        <p>The bar is on the training floor, so a shake is a few steps away. Every blend lists its macros.</p>
        <div className="bar-main">
          <ul className={'blends' + (all ? ' all' : '')}>{BLENDS.slice(0, all ? 9 : 6).map((x, i) => <li key={x[0]}><button aria-pressed={a === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setA(i)} onClick={() => setA(i)}><b>{x[0]}</b><span>Rp {x[1]}K</span></button></li>)}</ul>
          <div className="stack" role="img" aria-label={`${b[0]}: ${b[2]} grams protein, ${b[4]} grams carbohydrate, ${b[3]} grams fat`}>
            {st.map((s, i) => <i key={s.t} className={'m' + i} style={{ transform: `translateY(${-s.y / .86}%) scaleY(${s.g / 86})` }} />)}
            {st.map((s) => <span key={s.t} style={{ bottom: `calc(${(s.y + s.g / 2) / .86}% - .7em)` }}>{s.g}g {s.t}</span>)}
          </div>
        </div>
        <p className="note ing">{b[6]}. {b[5]} kcal.</p>
        <div className="row"><button className="btn" onClick={() => { choose({ shake: b[0] }); go('visit'); }}>Add to my message</button><button className="link" onClick={() => { setAll(!all); if (all && a > 5) setA(0); }}>{all ? 'Show six' : 'Show all nine'}</button><button className="link" onClick={() => setDlg(true)}>Build your own</button></div>
      </div>
      <Dialog open={dlg} onClose={() => setDlg(false)} title="Build your own shake"><div className="extras">{EXTRAS.map(([t, l]) => <div key={t}><h4>{t}</h4>{l.map(([n, p]) => <p key={n}><span>{n}</span><b>{p}</b></p>)}</div>)}</div><p>Prices are in thousands of rupiah and exclude 5% service and 10% government tax.</p></Dialog>
    </section>
  );
}
