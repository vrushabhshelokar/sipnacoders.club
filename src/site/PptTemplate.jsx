// Vibe-A-Thon: "Idea PPT Template" section. Sits right under the Problem Statement Release section (see HackathonTeaser.jsx).
// A tilting stack of the template slides (it follows the mouse / finger, auto-plays, and the little tabs jump to a slide),
// plus two buttons: Download PPT (saves the .pptx) and Preview PDF (opens the PDF in a new tab).
//
// TO CHANGE THE TEMPLATE LATER: replace the files in public/ppt-template/ and keep the same names:
//   VIBE-A-THON-2026-Idea-PPT-Template.pptx   (the file people download)
//   VIBE-A-THON-2026-Idea-PPT-Template.pdf    (the preview PDF)
//   s1.webp ... s6.webp                       (the six slide pictures shown in the stack)
// The deadline words are in DEADLINE below.
import { useEffect, useRef, useState } from 'react';
import { Reveal } from './ui';
import './PptTemplate.css';

const BASE = '/ppt-template/';
const PPTX = `${BASE}VIBE-A-THON-2026-Idea-PPT-Template.pptx`;
const PDF = `${BASE}VIBE-A-THON-2026-Idea-PPT-Template.pdf`;
const FILE_NAME = 'VIBE-A-THON 2026 Idea PPT Template.pptx';
const DEADLINE = '22 December';
const SLIDES = [
  { src: `${BASE}s1.webp`, tab: 'Team', title: 'Team details' },
  { src: `${BASE}s2.webp`, tab: 'Idea', title: 'Idea title and solution' },
  { src: `${BASE}s3.webp`, tab: 'Tech', title: 'Technical approach' },
  { src: `${BASE}s4.webp`, tab: 'Feasible', title: 'Feasibility and viability' },
  { src: `${BASE}s5.webp`, tab: 'Impact', title: 'Impact and benefits' },
  { src: `${BASE}s6.webp`, tab: 'Refs', title: 'Research and references' },
];
const N = SLIDES.length;
const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const svg = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
const DownloadIcon = () => (<svg {...svg}><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M5 21h14" /></svg>);
const EyeIcon = () => (<svg {...svg}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>);

export default function PptTemplate() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);      // is the section on screen (autoplay only runs while it is)
  const root = useRef(null);
  const stage = useRef(null);
  const track = useRef(null);
  const phone = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // phone: the slides are a swipe row instead of the 3D stack (see the CSS), so no autoplay there
  useEffect(() => {
    const mq = window.matchMedia ? window.matchMedia('(max-width: 860px)') : null;
    const set = () => { phone.current = !!(mq && mq.matches); };
    set();
    if (mq && mq.addEventListener) mq.addEventListener('change', set);
    return () => { if (mq && mq.removeEventListener) mq.removeEventListener('change', set); };
  }, []);

  useEffect(() => {
    if (!seen || paused || calm() || phone.current) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % N), 3200);
    return () => clearInterval(t);
  }, [seen, paused]);

  // phone: swiping the row changes the slide number / dots
  const raf = useRef(0);
  const onScroll = () => {
    if (!phone.current) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const t = track.current;
      if (!t || !t.children[0]) return;
      const step = t.children[1] ? t.children[1].offsetLeft - t.children[0].offsetLeft : t.clientWidth;
      const i = Math.max(0, Math.min(N - 1, Math.round(t.scrollLeft / (step || 1))));
      setIdx(i);
    });
  };
  const go = (i) => {
    setIdx(i);
    setPaused(true);
    const t = track.current;
    if (phone.current && t && t.children[i]) {
      const c = t.children[i];
      t.scrollTo({ left: c.offsetLeft - (t.clientWidth - c.clientWidth) / 2, behavior: calm() ? 'auto' : 'smooth' });
    }
  };

  // the stack leans towards the pointer
  const lean = (e) => {
    const s = stage.current;
    if (!s || calm() || phone.current) return;
    const r = s.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    s.style.setProperty('--ry', `${(px * 16).toFixed(2)}deg`);
    s.style.setProperty('--rx', `${(-py * 12).toFixed(2)}deg`);
    s.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
    s.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
  };
  const rest = () => {
    const s = stage.current;
    if (!s) return;
    s.style.setProperty('--ry', '0deg');
    s.style.setProperty('--rx', '0deg');
    setPaused(false);
  };

  return (
    <section id="ppt-template" className="cy-ppt" aria-labelledby="cy-ppt-heading" ref={root}>
      <Reveal className="cy-why-head">
        <span className="cy-why-eyebrow">Round 1 Submission</span>
        <h2 id="cy-ppt-heading" className="cy-why-h">Idea PPT Template</h2>
        <p className="cy-why-sub">
          Make your idea PPT on this template only. Keep it to 6 slides, write in points, and submit by {DEADLINE}.
        </p>
      </Reveal>

      <Reveal className="cy-ppt-card">
        <div className="cy-ppt-info">
          <span className="cy-ppt-chip"><i className="cy-ppt-dot" aria-hidden="true" />Ready to use</span>
          <h3 className="cy-ppt-title">Idea PPT{' '}<br />Template</h3>
          <p className="cy-ppt-note">
            Download it, fill in the pointers slide by slide, and do not change the headings. Delete the last instructions slide before you submit.
          </p>
          <ul className="cy-ppt-meta" aria-label="About the file">
            <li>PPTX</li>
            <li>6 slides</li>
            <li>Round 1</li>
          </ul>
        </div>

        <div className="cy-ppt-view">
          <div
            className="cy-ppt-stage"
            ref={stage}
            onPointerMove={lean}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={rest}
          >
            <div className="cy-ppt-stack" ref={track} onScroll={onScroll}>
              {SLIDES.map((s, i) => {
                const pos = (i - idx + N) % N;
                const state = pos === 0 ? '0' : pos === 1 ? '1' : pos === 2 ? '2' : pos === N - 1 ? 'out' : 'hide';
                return (
                  <figure className="cy-ppt-slide" data-pos={state} key={s.src} aria-hidden={pos !== 0}>
                    <img src={s.src} alt={`Template slide ${i + 1}: ${s.title}`} loading="lazy" decoding="async" width="1280" height="720" draggable="false" />
                    {pos === 0 && <i className="cy-ppt-scan" aria-hidden="true" />}
                    <i className="cy-ppt-sheen" aria-hidden="true" />
                  </figure>
                );
              })}
            </div>
            <i className="cy-ppt-br tl" aria-hidden="true" /><i className="cy-ppt-br tr" aria-hidden="true" />
            <i className="cy-ppt-br bl" aria-hidden="true" /><i className="cy-ppt-br brr" aria-hidden="true" />
            <span className="cy-ppt-tag" aria-live="polite">
              <b>{String(idx + 1).padStart(2, '0')}</b> / {String(N).padStart(2, '0')} &nbsp;{SLIDES[idx].title}
            </span>
          </div>

          <div className="cy-ppt-dots" aria-hidden="true">
            {SLIDES.map((s, i) => (<i key={s.tab} className={i === idx ? 'is-on' : ''} />))}
          </div>
          <div className="cy-ppt-tabs" role="tablist" aria-label="Template slides">
            {SLIDES.map((s, i) => (
              <button
                key={s.tab}
                type="button"
                role="tab"
                aria-selected={i === idx}
                className={`cy-ppt-tab${i === idx ? ' is-on' : ''}`}
                onClick={() => go(i)}
                onMouseLeave={() => setPaused(false)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>{s.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="cy-ppt-act-row">
          <div className="cy-ppt-actions">
            <a className="cy-ppt-btn cy-ppt-btn-main" href={PPTX} download={FILE_NAME}>
              <DownloadIcon /><span>Download PPT</span>
            </a>
            <a className="cy-ppt-btn cy-ppt-btn-ghost" href={PDF} target="_blank" rel="noopener noreferrer">
              <EyeIcon /><span>Preview PDF</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
