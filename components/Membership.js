'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { DUR, TIERS, REVIEWS } from '@/lib/data';
import { calm, choose, go } from '@/lib/store';
import Pic from './Pic';
const f = (n) => 'Rp ' + String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
function Price({ v }) {
  const r = useRef(null), o = useRef({ v }), [first] = useState(f(v));
  useEffect(() => {
    const t = gsap.to(o.current, { v, duration: calm() ? 0 : .6, ease: 'power3.out', onUpdate: () => { if (r.current) r.current.textContent = f(o.current.v); } });
    return () => t.kill();
  }, [v]);
  return <><strong ref={r} aria-hidden="true">{first}</strong><span className="sr">{f(v)}</span></>;
}
export default function Membership() {
  const [d, setD] = useState(0), [ktp, setK] = useState(false), [fl, setF] = useState(-1), [rv, setR] = useState(0);
  return (
    <section id="membership" className="mem">
      <i className="edge" /><div className="mem-head"><div><h2 data-t="count">Choose how long you’re staying</h2><p>Every pass is one payment, with no contract and no joining fee. Walk in, or ask for yours on WhatsApp.</p></div>
        <label className="ktp"><input type="checkbox" checked={ktp} onChange={(e) => setK(e.target.checked)} /><i />I hold a KTP or KITAP, 20% off</label></div>
      <div className="dur" role="group" aria-label="Length of pass">{DUR.map(([t], i) => <button key={t} aria-pressed={d === i} onClick={() => setD(i)}>{t}</button>)}</div>
      <div className="mem-grid">
        {TIERS.map((t, i) => { const v = t.p[d] * 1000 * (ktp ? .8 : 1); return (
          <div key={t.t} className={'tier' + (fl === i ? ' on' : '') + (t.pop ? ' pop' : '')}><div className="in">
            <div className="front" inert={fl === i}><h3>{t.t}{t.pop && <em>Most popular</em>}</h3><p>{t.d}</p>
              <div className="price"><Price v={v} /><span>{DUR[d][1] > 1 ? `About ${f(Math.round(v / DUR[d][1] / 1000) * 1000)} a day` : 'For one day'}</span></div>
              <div className="row"><button className="btn" onClick={() => { choose({ pass: `${t.t}, ${DUR[d][0]}, ${f(v)}${ktp ? ' with the KTP or KITAP discount' : ''}` }); go('visit'); }}>Ask for this pass</button><button className="link" onClick={() => setF(i)}>What’s included</button></div></div>
            <div className="back" inert={fl !== i}><h3>{t.t}</h3><ul>{t.inc.map((x) => <li key={x}>{x}</li>)}</ul><p>Sales are final and can’t be refunded or transferred.</p><button className="btn" onClick={() => setF(-1)}>Back to the price</button></div>
          </div></div>); })}
        <figure className="review">{REVIEWS.map((r, i) => <Pic key={r[0]} n={r[2]} sizes="30vw" className={i === rv ? 'on' : ''} />)}
          <figcaption><b>4.8 stars on Google</b><div className="swap">{REVIEWS.map((r, i) => <blockquote key={r[0]} className={i === rv ? 'on' : ''} aria-hidden={i !== rv}>“{r[1]}” <cite>{r[0]}</cite></blockquote>)}</div><button className="link" onClick={() => setR((rv + 1) % 3)}>Next review</button></figcaption></figure>
      </div>
      <p className="note">Prices exclude 10% government tax. The discount doesn’t apply to promotional rates. 3-day passes run on consecutive days.</p>
    </section>
  );
}
