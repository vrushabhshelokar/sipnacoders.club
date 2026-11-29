// Upcoming events page.
// - Real events from `upcomingEvents` (data/site.js) show as cards, with the mystery card on top while it is live.
// - Nothing announced + SHOW_UPCOMING = true  (site/upcomingConfig.js) -> the mystery card (hackathon / workshop / online, 5 looks).
// - Nothing announced + SHOW_UPCOMING = false                          -> a "coming soon" panel with Instagram + "See past events" buttons.
import { Link } from 'react-router-dom';
import { Icon } from '../site/Icons';
import { PageHead } from '../site/ui';
import { UpcomingBlock, useUpcoming } from '../site/events';
import { isTeaserLive } from '../site/HackathonTeaser';
import UpcomingSoon from '../site/UpcomingSoon';
import HiddenNote from '../site/HiddenNote';
import PsAlertStrip from '../site/PsAlertStrip';
import { getDesign } from '../site/teaserCore';
import { eventName } from '../site/eventLive';
import '../site/Cyber.css';
import '../site/UpcomingClean.css';   // the clean, minimal, phone-first look of the Vibe-A-Thon page (delete this line to get the old look back)
import '../site/mobileSlider.js';   // phone only: Why Participate + Have Any Questions cards slide one by one with arrow buttons (delete this line to get stacked cards back)

export default function Upcoming() {
  const list = useUpcoming();
  const quiet = !list.length && !isTeaserLive();   // nothing announced and the mystery card is switched off
  const cyber = getDesign().card === 16;           // the Cyber design (21) gives the whole page its cyberpunk look
  // Cyber design + EVENT_NAME written: the page is all about that one event (no heading above the card)
  const named = cyber && !quiet && !!eventName();

  return (
    <div className={cyber ? `up-cy${named ? ' up-cy-named' : ''}` : undefined}>
      {/* named event (Cyber look): no heading above, the "Signal detected" card starts the page */}
      {!named && (
        <PageHead
          eyebrow="Upcoming"
          title="Upcoming events"
          sub="Workshops, hackathons and contests. Here's what the club is planning next."
        />
      )}
      <section id="upcoming" className="s-section s-section-first" style={named ? { paddingTop: 110 } : undefined}>
        <PsAlertStrip />
        <div className="s-container">
          {quiet && <HiddenNote />}
          {quiet ? <UpcomingSoon /> : <UpcomingBlock />}
          {!quiet && (
            <div className="s-more">
              <Link to="/events#past" className="s-link">See what we&apos;ve done so far <Icon.ArrowRight size={16} /></Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}