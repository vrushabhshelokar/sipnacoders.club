// Premium "Upcoming event" block on the Home page (poster on the left, details + countdown on the right).
// It shows the first event of `upcomingEvents` (data/site.js). Optional fields on that event: `highlights` (the 4 tiles) and `perks` (the tick list).
import { Icon } from './Icons';
import { Reveal } from './ui';
import FitPoster from './FitPoster';
import { Countdown } from './events';
import { fmtDay, fmtMon, fmtFull, relative } from './time';
import './QuizFeature.css';

export default function QuizFeature({ ev }) {
  if (!ev) return null;
  const tiles = ev.highlights || [];
  const perks = ev.perks || [];
  return (
    <Reveal className="qf">
      <div className="qf-glow" aria-hidden="true" />
      <div className="qf-poster">
        <FitPoster src={ev.poster} alt={`${ev.title} poster`} ratio={0.8} />
        {tiles[2] && <span className="qf-badge">{tiles[2].k}</span>}
      </div>

      <div className="qf-body">
        <span className="qf-live"><i /> Registrations open</span>
        <h2 className="qf-title">{ev.title}</h2>
        <p className="qf-desc">{ev.description}</p>

        {tiles.length > 0 && (
          <div className="qf-tiles">
            {tiles.map((t) => (
              <div className="qf-tile" key={t.l}><b>{t.k}</b><span>{t.l}</span></div>
            ))}
          </div>
        )}

        <div className="qf-when">
          <div className="qf-date" aria-hidden="true">
            <b>{ev.at ? fmtDay(ev.at) : 'TBA'}</b><span>{ev.at ? fmtMon(ev.at) : 'Date'}</span>
          </div>
          <div className="qf-when-txt">
            <strong>{ev.at ? fmtFull(ev.at) : 'Date to be announced'}</strong>
            <span><Icon.MapPin size={14} /> {ev.venue || 'Venue TBA'}</span>
          </div>
          <em className="qf-rel">{relative(ev.at)}</em>
        </div>

        {perks.length > 0 && (
          <ul className="qf-perks">
            {perks.map((p) => <li key={p}><Icon.Check size={15} /> {p}</li>)}
          </ul>
        )}

        {ev.at && <Countdown at={ev.at} />}

        {ev.registerLink && (
          <div className="qf-actions">
            <a className="qf-cta" href={ev.registerLink} target="_blank" rel="noopener noreferrer">
              Register now <Icon.ArrowUpRight size={18} />
            </a>
            <span className="qf-note">Free · takes 1 minute</span>
          </div>
        )}
      </div>
    </Reveal>
  );
}
