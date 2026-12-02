// Red "Event update" note. It shows only while the event is switched off on purpose
// (dashboard -> Upcoming event -> Show the event on the site = Hidden), on the Upcoming page and on /register.
// The words come from the dashboard (Upcoming event tab -> "Note while the event is hidden"), else HIDDEN_NOTE in upcomingConfig.js.
import { Icon } from './Icons';
import { useSwitch } from './liveSettings';
import { hiddenNoteLive } from './eventLive';
import { SHOW_UPCOMING } from './upcomingConfig';
import './HiddenNote.css';

export default function HiddenNote({ className = '' }) {
  const eventShown = !!useSwitch('upcomingShow', SHOW_UPCOMING);
  const text = hiddenNoteLive();
  if (eventShown || !text) return null;
  return (
    <aside className={`hn ${className}`.trim()} role="note" aria-label="Event update">
      <span className="hn-badge" aria-hidden="true"><Icon.Warn size={22} /></span>
      <div className="hn-copy">
        <span className="hn-tag">Event update</span>
        <p className="hn-text">{text}</p>
      </div>
    </aside>
  );
}
