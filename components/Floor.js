'use client';
import { useEffect, useRef, useState } from 'react';
import { FACTS, ZONES } from '@/lib/data';
import { fitSpots } from '@/lib/floorfit';
import { calm } from '@/lib/store';
import Pic from './Pic';
const FIXED = ['Lifting platform', 'Squat racks', 'Flat bench'];
export default function Floor() {
  const [step, setStep] = useState(0), [flip, setFlip] = useState(-1), [spots, setSpots] = useState([]);
  const hold = useRef(null), pic = useRef(null), tag = useRef(null);
  useEffect(() => {
    const h = hold.current, onStep = (e) => setStep(e.detail), fit = () => pic.current && setSpots(fitSpots(pic.current));
    h.addEventListener('step', onStep); fit();
    const ro = new ResizeObserver(fit); ro.observe(pic.current);
    return () => { h.removeEventListener('step', onStep); ro.disconnect(); };
  }, []);
  const pick = (i) => {
    setStep(i); const h = hold.current, room = h.offsetHeight - h.firstElementChild.offsetHeight;
    if (room < 50 || calm()) return;
    const y = h.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(h.parentElement).scrollMarginTop) + room * [.12, .5, .9][i];
    window.__lenis ? window.__lenis.scrollTo(y) : scrollTo(0, y);
  };
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = pic.current.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, t = tag.current, z = pic.current.querySelector('img').getBoundingClientRect().width / r.width, ux = (x - r.width * .515) / z + r.width * .515, uy = (y - r.height * .43) / z + r.height * .43; let best, bd = 1e9;
    spots.forEach((s) => { const d = Math.hypot(s[1] - ux, s[2] - uy); if (d < bd) { bd = d; best = s; } });
    if (!best || bd > r.width * .13) { t.style.opacity = 0; return; }
    t.textContent = best[0]; t.style.opacity = 1;
    t.style.transform = `translate(${Math.min(x + 18, r.width - t.offsetWidth - 12)}px,${Math.max(y - 46, 10)}px)`;
  };
  return (
    <section id="floor" className="floor">
      <div className="hold" ref={hold}><div className="stage">
        <div className="floor-copy">
          <h2 data-t="sign">Nothing you have to work around</h2>
          <div className="tabs" role="group" aria-label="About the floor">{FACTS.map((f, i) => <button key={f.t} aria-pressed={step === i} onClick={() => pick(i)}>{f.t}</button>)}</div>
          <div className="swap">{FACTS.map((f, i) => <p key={f.t} className={step === i ? 'on' : ''} aria-hidden={step !== i}>{f.p}</p>)}</div>
          <a className="btn" href="#membership">See the passes</a>
        </div>
        <div className="floor-pic" ref={pic} onPointerMove={move} onPointerLeave={() => { tag.current.style.opacity = 0; }}>
          <Pic n="floor" alt="The training floor, with benches, racks and the neon Gymnasium sign at the far end" sizes="66vw" />
          <i className="dark" /><i className="glow" />
          <span className="tag" ref={tag} aria-hidden="true" />
          {spots.filter((s) => FIXED.includes(s[0])).map((s) => <span key={s[0]} className="fix" style={{ left: s[1], top: s[2] }}>{s[0]}</span>)}
        </div>
      </div></div>
      <div className="zones">
        <h2 data-t="rise">Six zones, one for every kind of training</h2>
        <div className="zgrid">{ZONES.map(([t, n, p], i) => (
          <button key={t} className={'flip' + (flip === i ? ' on' : '')} onClick={() => setFlip(flip === i ? -1 : i)} aria-label={`${t}. ${p}`}>
            <span className="in"><span className="front"><Pic n={n} sizes="(max-width:900px) 50vw, 33vw" /><b>{t}</b></span><span className="back"><b>{t}</b><span>{p}</span></span></span>
          </button>))}</div>
      </div>
    </section>
  );
}
