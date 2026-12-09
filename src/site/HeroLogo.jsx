// The Vibe-A-Thon logo at the top of the Upcoming card, in 3D. It takes the place of the big "VIBE-A-THON" lettering.
//
// The picture is THE poster (src/assets/upcoming/hackathon.webp, or the banner uploaded in the dashboard), so the logo is the same
// one as in the popup and on the Register page. Change that one file and this changes too.
//
// How the 3D works (the look is in HeroLogo.css):
//   - the logo is drawn in 10 dark copies behind it, a little deeper each time: when it tilts you see a thick slab
//   - a soft glow sits behind, and a mint glint sweeps over the logo every few seconds
//   - it sways, bobs and glints BY ITSELF all the time (computer and phone). The mouse over the card, or a sideways finger drag, only adds a little tilt on top
//   - "reduce motion" in the phone / computer settings: no movement at all, only the still 3D slab
// If the picture cannot load, the plain lettering (the `fallback`) is shown instead.
import { useEffect, useRef, useState } from 'react';
import './HeroLogo.css';

const LAYERS = 10;                // how many dark copies make the thickness
const MAX_Y = 9, MAX_X = 5;        // the most the mouse adds on top of the float (degrees)
const DRAG_Y = 26;                // the most a sideways finger drag tilts it (degrees)
const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export default function HeroLogo({ src, name, as: Tag = 'h2', seen = false, sticker = true, fallback = null }) {
  const root = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // a picture that was already in the cache can finish before React listens for onLoad: look once after mounting
  useEffect(() => {
    const img = root.current && root.current.querySelector('.hl-front');
    if (img && img.complete) { if (img.naturalWidth) setReady(true); else setFailed(true); }
  }, []);

  // pointer: mouse over the whole card tilts the logo; a touch drag on the logo tilts it sideways
  useEffect(() => {
    const el = root.current;
    if (!el || failed || calm()) return undefined;
    const card = el.closest('.cy') || el;
    let raf = 0; let next = null; let drag = null;
    const apply = () => {
      raf = 0;
      if (!next) return;
      el.style.setProperty('--rx', `${next.rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${next.ry.toFixed(2)}deg`);
      el.style.setProperty('--gx', `${next.gx.toFixed(1)}%`);
      el.style.setProperty('--gy', `${next.gy.toFixed(1)}%`);
    };
    const set = (v) => { next = v; if (!raf) raf = requestAnimationFrame(apply); };
    const live = (on) => el.classList.toggle('is-live', on);
    const rest = () => { live(false); set({ rx: 0, ry: 0, gx: 50, gy: 50 }); };

    const move = (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      const r = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (card.clientWidth / 2)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 360));
      live(true);
      set({ rx: -dy * MAX_X, ry: dx * MAX_Y, gx: 50 + dx * 45, gy: 50 + dy * 45 });
    };
    const down = (e) => {
      if (e.pointerType === 'mouse') return;
      drag = { x: e.clientX, w: el.clientWidth || 300 };
      live(true);
    };
    const drift = (e) => {
      if (!drag) return;
      const k = Math.max(-1, Math.min(1, (e.clientX - drag.x) / (drag.w * 0.6)));
      set({ rx: 0, ry: k * DRAG_Y, gx: 50 + k * 45, gy: 50 });
    };
    const up = () => { if (drag) { drag = null; rest(); } };

    card.addEventListener('pointermove', move, { passive: true });
    card.addEventListener('pointerleave', rest, { passive: true });
    el.addEventListener('pointerdown', down, { passive: true });
    el.addEventListener('pointermove', drift, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('pointercancel', up, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', rest);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', drift);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [failed]);

  if (failed) return fallback;

  const cls = `hl${sticker ? ' is-sticker' : ''}${ready ? ' is-ready' : ''}${ready && seen ? ' is-in' : ''}`;
  return (
    <Tag className="hl-h">
      <span ref={root} className={cls} style={{ '--hl-url': `url("${src}")` }} role="img" aria-label={name}>
        <span className="hl-glow" aria-hidden="true" />
        <span className="hl-float" aria-hidden="true">
          <span className="hl-stage">
            {Array.from({ length: LAYERS }, (_, i) => (
              <img key={i} className="hl-layer hl-depth" style={{ '--i': LAYERS - i }} src={src} alt="" aria-hidden="true" draggable="false" />
            ))}
            <img className="hl-layer hl-front" src={src} alt="" draggable="false" onLoad={() => setReady(true)} onError={() => setFailed(true)} />
            <span className="hl-shine" />
          </span>
        </span>
      </span>
    </Tag>
  );
}
