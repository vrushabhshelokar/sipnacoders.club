// "Sponsorships are open" section at the bottom of the Vibe-A-Thon page: who to call or write to.
// The words and the contact person are in src/data/sponsorship.js. The email is the club email (LINKS.email).
// Any button on the site can open this section with the link /upcoming#sponsorship (it scrolls here even while the page is still loading).
// To remove the section, delete <Sponsorship /> in HackathonTeaser.jsx.
import { useEffect, useRef } from 'react';
import { Icon } from './Icons';
import { useLinks } from './siteLive';
import { SPONSOR, SPONSOR_ID } from '../data/sponsorship';
import './Sponsorship.css';

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default function Sponsorship() {
  const email = String(useLinks().email || '').trim();
  const ref = useRef(null);
  const { person } = SPONSOR;
  const tel = `tel:${person.phone.replace(/[^\d+]/g, '')}`;

  // opened with /upcoming#sponsorship: the page above this section is still loading and growing, so go there again a few times,
  // and stop as soon as the visitor scrolls or taps by themselves
  useEffect(() => {
    if (window.location.hash !== `#${SPONSOR_ID}`) return undefined;
    const go = () => { if (ref.current) ref.current.scrollIntoView({ block: 'start' }); };
    const timers = [0, 400, 1000, 2000].map((ms) => window.setTimeout(go, ms));
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    const stop = () => timers.forEach((t) => window.clearTimeout(t));
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    return () => { stop(); events.forEach((e) => window.removeEventListener(e, stop)); };
  }, []);

  return (
    <section ref={ref} id={SPONSOR_ID} className="sp-section" aria-labelledby="sp-title">
      <div className="sp-card">
        <div className="sp-copy">
          <span className="sp-tag">{SPONSOR.tag}</span>
          <h2 id="sp-title" className="sp-title">{SPONSOR.title}</h2>
          <p className="sp-text">{SPONSOR.text}</p>
        </div>

        <div className="sp-contact">
          <p className="sp-who">
            <span className="sp-who-label">{SPONSOR.contactLabel}</span>
            <b>{person.name}</b>
            <span className="sp-who-role">{person.role}</span>
          </p>
          <a className="sp-row" href={tel}>
            <span className="sp-ico"><PhoneIcon /></span>
            <span className="sp-val"><small>Phone</small><b>{person.phone}</b></span>
          </a>
          {email && (
            <a className="sp-row" href={`mailto:${email}`}>
              <span className="sp-ico"><Icon.Mail size={20} /></span>
              <span className="sp-val"><small>Email</small><b>{email}</b></span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
