'use client';
import { useEffect, useRef, useState } from 'react';
import { STEPS } from '@/lib/data';
import { calm } from '@/lib/store';
import Pic from './Pic';
export default function Recovery() {
  const [a, setA] = useState(0), s = STEPS[a], hold = useRef(null);
  useEffect(() => { const h = hold.current, f = (e) => setA(e.detail); h.addEventListener('step', f); return () => h.removeEventListener('step', f); }, []);
  const pick = (i) => {
    setA(i); const h = hold.current, room = h.offsetHeight - h.firstElementChild.offsetHeight; if (room < 50 || calm()) return;
    const y = h.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(h.parentElement).scrollMarginTop) + room * (i + .6) / 4;
    window.__lenis ? window.__lenis.scrollTo(y) : scrollTo(0, y);
  };
  return (
    <section id="recovery" className="rec">
      <i className="edge l" />
      <div className="rec-hold" ref={hold}><div className="rec-in">
        <div className={'rec-pics ' + s.img}>
          <div className="rp sauna"><div><Pic n="sauna" alt="Member sitting in the cedar sauna" /></div></div>
          <div className="rp pool"><div><Pic n="pool" alt="Member walking beside the outdoor pool" /></div></div>
          <div className="clock"><b key={a}>{s.time}</b><span>{s.t}</span></div>
        </div>
        <div className="rec-copy">
          <h2 data-t="slow">Training is the stimulus. Recovery is the adaptation.</h2>
          <div className="scale">
            <div className="tabs" role="group" aria-label="Recovery routine">{STEPS.map((x, i) => <button key={x.t} aria-pressed={a === i} onClick={() => pick(i)}>{x.t}</button>)}</div>
            <div className="bar46" aria-hidden="true">{STEPS.map((x, i) => <i key={x.t} className={a === i ? 'on' : ''} style={{ flexGrow: x.m }}><u /></i>)}</div>
            <p className="note">Each block is as long as the real time.</p>
          </div>
          <div className="swap">{STEPS.map((x, i) => <p key={x.t} className={a === i ? 'on' : ''} aria-hidden={a !== i}>{x.p}</p>)}</div>
          <p>Sauna, hammam and cold plunge come with every Gym + Recovery pass. There is no fee per visit and nothing to book.</p>
          <a className="btn" href="#membership">See Gym + Recovery</a>
        </div>
      </div></div>
    </section>
  );
}
