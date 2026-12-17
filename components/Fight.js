'use client';
import { useEffect, useRef, useState } from 'react';
import { CLASSES } from '@/lib/data';
import { quad, cover, same } from '@/lib/gl';
import { calm, choose, go } from '@/lib/store';
import Pic from './Pic';
const PADS = [[.2, .55], [.3, .68], [.16, .73]], FOCUS = [.3, .62], IW = 1013, IH = 1800;
// The photo behaves like a leather pad: it caves in where it is hit, then springs back.
const FS = `precision highp float;varying vec2 v;uniform sampler2D A;uniform vec4 ca;uniform vec2 h;uniform float k,asp,on,fl;
void main(){vec2 d=v-h;d.x*=asp;float r=length(d);vec2 n=d/max(r,.001);
float g=exp(-r*r*34.);float q=(r-.2)*9.;float w=exp(-q*q);
float push=k*(g*r*1.5-w*.035);vec2 o=n*push;o.x/=asp;
vec3 c=texture2D(A,(v+o)*ca.xy+ca.zw).rgb;
float sh=dot(n,normalize(vec2(-.5,-.8)))*(g*r*7.-w*.55)*k;
c*=1.+clamp(sh,-.5,.7);c*=1.-g*k*.3;
c*=.66+on*.14;c+=c*fl*.4*smoothstep(1.,.1,v.y);
gl_FragColor=vec4(c,1.);}`;
const hh = (n) => String(n).padStart(2, '0') + ':00';
export default function Fight() {
  const [hits, setHits] = useState(0), [act, setAct] = useState(0), [next, setNext] = useState(null), [pos, setPos] = useState([50, 50]);
  const cv = useRef(null), box = useRef(null), strike = useRef(() => {}), place = useRef(() => {}), n = useRef(0);
  useEffect(() => { // next class on Bali time (UTC+8), Monday to Saturday
    const d = new Date(Date.now() + 8 * 36e5), day = d.getUTCDay(), hr = d.getUTCHours() + d.getUTCMinutes() / 60;
    let i = day === 0 ? -1 : CLASSES.findIndex((c) => c[0] > hr && c[2] !== 'Open gym'), when = 'today';
    if (i < 0) { i = 0; when = day === 6 ? 'on Monday' : 'tomorrow'; }
    setNext([i, when]); setAct(i);
  }, []);
  useEffect(() => {
    const b = box.current; let g, t, started = false, raf = 0, t0 = 0, hit = [.3, .5], fl = 0, lum = 0, dead = false, vis = false;
    const frame = (now) => {
      raf = 0; if (!g || dead) return;
      const [w, h] = g.size(), e = (now - t0) / 1000, k = t0 && !calm() ? Math.exp(-e * 5.2) * Math.cos(e * 17) : 0;
      lum += (n.current - lum) * .12; fl *= .93;
      g.bind(t, 0, 'A'); g.set('ca', ...cover(w, h, IW, IH, ...FOCUS)); g.set('asp', w / h); g.set('h', ...hit); g.set('k', k); g.set('on', lum); g.set('fl', fl); g.draw();
      if (vis && ((t0 && e < 1.4) || Math.abs(n.current - lum) > .01)) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    strike.current = (x, y, power) => { hit = [x, y]; t0 = performance.now(); fl = calm() ? 0 : power; kick(); };
    place.current = () => { const c = cover(b.clientWidth, b.clientHeight, IW, IH, ...FOCUS), q = PADS[Math.min(n.current, 2)]; setPos([(q[0] - c[2]) / c[0] * 100, (q[1] - c[3]) / c[1] * 100]); kick(); };
    const io = new IntersectionObserver(async ([e]) => {
      vis = e.isIntersecting; if (!vis) return; if (started) return kick(); started = true;
      try { const im = await same(b.querySelector('img')); if (dead) return; g = quad(cv.current, FS); if (!g) return; t = g.tex(im); frame(0); cv.current.classList.add('ready'); } catch {}
    }, { rootMargin: '400px' });
    io.observe(b); const ro = new ResizeObserver(() => place.current()); ro.observe(b);
    return () => { dead = true; io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const land = (x, y) => { n.current = Math.min(n.current + 1, 3); setHits(n.current); strike.current(x, y, n.current === 3 ? 1.4 : .8); place.current(); if (n.current === 3 && next) setAct(next[0]); };
  const again = () => { n.current = 0; setHits(0); place.current(); };
  const tap = (e) => {
    if (e.target.closest('button')) return;
    const r = box.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (hits < 3 && Math.hypot((x * 100 - pos[0]) * r.width / r.height, y * 100 - pos[1]) < 16) land(x, y); else strike.current(x, y, .3);
  };
  const c = CLASSES[act];
  return (
    <section id="fight" className={'fight lit' + hits}>
      <i className="edge" /><div className="fight-bg">{['ring', 'bags', 'combat', 'strength'].map((x) => <Pic key={x} n={x} sizes="100vw" className={c[4] === x ? 'on' : ''} />)}<i /><i /><i /></div>
      <div className="pads" ref={box} onClick={tap}>
        <Pic n="pads" alt="A boxer working the pads in the Fight Studio" sizes="(max-width:900px) 100vw, 42vw" /><canvas ref={cv} aria-hidden="true" />
        {hits < 3 && <button className="target" style={{ left: pos[0] + '%', top: pos[1] + '%' }} onClick={() => land(pos[0] / 100, pos[1] / 100)} aria-label={`Hit the pad, ${3 - hits} to go`} />}
        <div className="pads-say" aria-live="polite">{hits < 3 ? <b>{['Hit the pad', 'Again', 'One more'][hits]}</b> : <><b>{next ? `Next class: ${CLASSES[next[0]][2]}, ${hh(CLASSES[next[0]][0])} ${next[1]}` : 'Studio lit'}</b><button className="link" onClick={again}>Go another round</button></>}</div>
      </div>
      <div className="fight-copy">
        <h2 data-t="punch">Three hits light the studio</h2>
        <p>The same lineup runs Monday to Saturday, taught in English. Basic classes are open to every level, with no sparring and no booking. Just walk in.</p>
        <ul className="times">{CLASSES.map((x, i) => <li key={i}><button aria-pressed={act === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setAct(i)} onFocus={() => setAct(i)} onClick={() => setAct(i)}><span>{hh(x[0])}</span><b>{x[2]}</b><em>{x[3]}</em></button></li>)}</ul>
        <div className="row"><p className="note">{c[5]}</p><button className="btn" onClick={() => { choose({ cls: `${c[2]} at ${hh(c[0])}` }); go('visit'); }}>Ask about this class</button></div>
      </div>
    </section>
  );
}
