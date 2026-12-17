'use client';
import { useEffect, useState } from 'react';
import { FAQ, NAV, WA } from '@/lib/data';
import { useChoice } from '@/lib/store';
import Dialog from './Dialog';
const TOPICS = ['A pass', 'A class', 'Personal training', 'Events', 'Partnership', 'Working here'];
export default function Visit() {
  const c = useChoice(), [faq, setFaq] = useState(false), [name, setName] = useState(''), [topic, setTopic] = useState('A pass'), [msg, setMsg] = useState('');
  useEffect(() => {
    const l = [c.pass && `I’d like this pass: ${c.pass}.`, c.cls && `I’d like to try ${c.cls}.`, c.shake && `Please have a ${c.shake} shake ready after my session.`].filter(Boolean);
    if (l.length) { setMsg(l.join('\n')); setTopic(!c.pass && c.cls ? 'A class' : 'A pass'); }
  }, [c]);
  const send = (e) => { e.preventDefault(); window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Hi Gymnasium, I’m ${name.trim()}. Topic: ${topic}.\n${msg}`)}`, '_blank', 'noopener'); };
  return (
    <>
      <section id="visit" className="visit">
        <i className="edge l" /><div className="visit-l">
          <h2 data-t="sign">The last building, at the back</h2>
          <p>We’re inside Onyx Park, formerly PARQ Ubud, about 10 minutes from the centre. Enter through the main gate and continue to the rear. Parking is on site.</p>
          <iframe title="Map to Gymnasium Bali" src="https://www.google.com/maps?q=Gymnasium+Bali+Onyx+Park+Ubud&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="row"><a className="btn ghost" href="https://maps.google.com/?q=Gymnasium+Bali" target="_blank" rel="noopener">Get directions</a><button className="link" onClick={() => setFaq(true)}>Common questions</button></div>
        </div>
        <form onSubmit={send}>
          <h3>Message the club</h3>
          <div className="two"><label>Your name<input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label>About<select value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label></div>
          <label className="grow">Message<textarea required value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell us when you’d like to come" /></label>
          <button className="btn">Continue in WhatsApp</button><p className="note">This opens WhatsApp with your message ready to send.</p>
        </form>
        <Dialog open={faq} onClose={() => setFaq(false)} title="Common questions"><div className="faq">{FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div></Dialog>
      </section>
      <footer>
        <div className="f-brand"><img src="/img/mark.webp" width="260" height="220" alt="" loading="lazy" /><p><b>Gymnasium Bali</b><br />© 2026</p></div>
        <p>Onyx Park, Jl. Sri Wedari No. 24<br />Tegallantang, Ubud, Gianyar, Bali 80571</p>
        <p>Open daily, 6am to 10pm<br /><a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">+62 812-3858-1815</a></p>
        <p><a href="mailto:gymnasiumbali@gmail.com">gymnasiumbali@gmail.com</a><br /><a href="https://www.instagram.com/gymnasium.bali/" target="_blank" rel="noopener">Instagram</a></p>
        <nav aria-label="Footer">{NAV.map(([i, t]) => <a key={i} href={'#' + i}>{t}</a>)}</nav>
      </footer>
    </>
  );
}
