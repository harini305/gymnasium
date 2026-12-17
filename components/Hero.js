'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SLIDES } from '@/lib/data';
import { quad, cover, same } from '@/lib/gl';
import { calm } from '@/lib/store';
// The sign comes on: the old photo dims, the neon tubes of the next one light first,
// then their light spreads outwards from the sign until the whole photo is lit.
const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec4 ca,cb;uniform vec2 sg;uniform float p,asp,z;
void main(){vec2 q=(v-.5)/z+.5;vec3 a=texture2D(A,q*ca.xy+ca.zw).rgb;vec3 b=texture2D(B,q*cb.xy+cb.zw).rgb;
float l=dot(b,vec3(.3,.59,.11));vec2 e=v-sg;e.x*=asp;float d=length(e);
float dim=mix(1.,.16,smoothstep(0.,.3,p));
float near=1.-smoothstep(.28,.62,d);
float tube=smoothstep(.5,.85,l)*near*smoothstep(.14,.34,p);
float front=(p-.3)*2.6;float lit=smoothstep(0.,.55,front-d+l*.28);lit=mix(lit,1.,smoothstep(.9,1.,p));
vec3 c=mix(a*dim,b,lit);c=mix(c,max(c,b),tube);
float bell=smoothstep(.16,.42,p)*(1.-smoothstep(.55,1.,p));
c+=vec3(.5,1.,.86)*exp(-d*3.2)*bell*.3*(.25+b);
gl_FragColor=vec4(c,1.);}`;
export default function Hero() {
  const [on, setOn] = useState(0), [more, setMore] = useState(false);
  const cv = useRef(null), api = useRef(null), root = useRef(null);
  useEffect(() => {
    let dead = false, cur = 0, tw, timer, seen = true, g, tex, ims;
    const s = { p: 1, z: 1 };
    const draw = (from, to) => {
      if (!g) return;
      const [w, h] = g.size(), c = (i) => cover(w, h, ims[i].width, ims[i].height, ...SLIDES[i].focus), b = c(to);
      g.bind(tex[from], 0, 'A'); g.bind(tex[to], 1, 'B'); g.set('ca', ...c(from)); g.set('cb', ...b);
      g.set('sg', (SLIDES[to].sign[0] - b[2]) / b[0], (SLIDES[to].sign[1] - b[3]) / b[1]);
      g.set('asp', w / h); g.set('p', s.p); g.set('z', s.z); g.draw();
    };
    const queue = () => { clearTimeout(timer); if (!calm()) timer = setTimeout(() => (seen && !document.hidden ? show((cur + 1) % 3) : queue()), 6500); };
    const show = (n) => {
      if (n === cur || dead || tw?.isActive()) return;
      const from = cur; cur = n; setMore(true); setOn(n);
      if (g && !calm()) { s.p = 0; s.z = 1; tw = gsap.to(s, { p: 1, z: 1.02, duration: [1.8, 2, 1.7][n], ease: 'sine.inOut', onUpdate: () => draw(from, n), onComplete: queue }); }
      else { draw(n, n); queue(); }
    };
    api.current = show;
    // photos 2 and 3 are only requested once the first screen is up
    const first = setTimeout(async () => {
      setMore(true); if (calm()) return;
      await new Promise((r) => setTimeout(r, 60)); if (dead) return;
      try { ims = await Promise.all([...root.current.querySelectorAll('.hero-pic img')].map(same)); } catch { return queue(); }
      if (dead) return;
      g = quad(cv.current, FS); if (!g) return queue();
      tex = ims.map((im) => g.tex(im)); draw(cur, cur); cv.current.classList.add('ready'); queue();
    }, 1500);
    const rs = () => !tw?.isActive() && draw(cur, cur);
    addEventListener('resize', rs);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }); io.observe(root.current);
    return () => { dead = true; clearTimeout(first); clearTimeout(timer); tw?.kill(); removeEventListener('resize', rs); io.disconnect(); };
  }, []);
  return (
    <section id="home" className="hero" ref={root}>
      <div className="hero-pic" onClick={() => api.current?.((on + 1) % 3)}>
        {SLIDES.map((s, i) => <img key={s.img} className={i === on ? 'on' : ''} src={i && !more ? undefined : `/img/${s.img}.webp`} srcSet={i && !more ? undefined : `/img/${s.img}-s.webp 733w, /img/${s.img}.webp 1200w`} sizes="(max-width:900px) 100vw, 56vw" alt={i === on ? s.alt : ''} fetchPriority={i ? 'low' : 'high'} style={{ objectPosition: `${s.focus[0] * 100}% ${s.focus[1] * 100}%` }} />)}
        <canvas ref={cv} aria-hidden="true" />
      </div>
      <div className="hero-copy">
        <h1>{SLIDES.map((s, i) => <button key={s.word} className={i === on ? 'on' : ''} onClick={() => api.current?.(i)}>{s.word}{' '}</button>)}</h1>
        <p>Ubud’s wellness and performance club, with a serious gym, a fight studio and a full recovery suite.</p>
        <div className="row"><a className="btn" href="#membership">Get a pass</a><a className="btn ghost" href="#floor">See the floor</a></div>
      </div>
    </section>
  );
}
