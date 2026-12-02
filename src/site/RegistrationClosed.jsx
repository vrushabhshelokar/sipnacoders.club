// Shown on /register while the admin has Vibe-A-Thon registration switched off (dashboard -> Site controls),
// or (hidden) while the whole event is switched off (dashboard -> Upcoming event -> Show Vibe-A-Thon). The hidden version does not name the event.
import { Link } from 'react-router-dom';
import { useLinks } from './siteLive';
import HiddenNote from './HiddenNote';

export default function RegistrationClosed({ hidden = false }) {
  const LINKS = useLinks();
  return (
    <header className="s-pagehead s-register-pagehead">
      <div className="s-pagehead-glow" aria-hidden="true" />
      <div className="s-container" style={{ textAlign: 'center', paddingBottom: 90 }}>
        <h1 className="s-h2">{hidden ? 'No event is open for registration' : 'Registrations are closed'}</h1>
        <p className="s-sub s-sub-lg" style={{ marginInline: 'auto' }}>
          {hidden
            ? 'There is nothing to register for right now. Follow us on Instagram to hear about the next event first.'
            : 'Thank you for the response. Follow us on Instagram to hear about the next event first.'}
        </p>
        {hidden && <div style={{ maxWidth: 640, margin: '26px auto 0' }}><HiddenNote /></div>}
        <div className="s-actions" style={{ justifyContent: 'center' }}>
          <a className="s-btn s-btn-light" href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
          <Link className="s-btn s-btn-ghost" to="/">Back to home</Link>
        </div>
      </div>
    </header>
  );
}
