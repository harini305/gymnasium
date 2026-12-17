'use client';
import { useEffect, useRef } from 'react';
export default function Dialog({ open, onClose, title, children }) {
  const r = useRef(null);
  useEffect(() => { const d = r.current; if (open && !d.open) { d.showModal(); window.__lenis?.stop(); } }, [open]);
  return (
    <dialog ref={r} onClose={() => { window.__lenis?.start(); onClose(); }} onClick={(e) => e.target === r.current && r.current.close()} data-lenis-prevent="" aria-label={title}>
      <div className="dlg"><div className="dlg-h"><h3>{title}</h3><button className="link" onClick={() => r.current.close()}>Close</button></div>{children}</div>
    </dialog>
  );
}
