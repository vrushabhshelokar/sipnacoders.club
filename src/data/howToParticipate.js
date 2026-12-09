/* =====================================================================
   HOW TO PARTICIPATE: 9 steps on one winding arrow route (Vibe-A-Thon page, under the WhatsApp band)
   Static on purpose: nothing moves. On phones and tablets each step is 1-2 words only.
   On desktop / laptop (1024px and wider) each step also shows ONE short sentence (`line`) under the words.
   You only edit THIS file to change the text. The look is in site/HowToParticipate.jsx + .css.

   - Steps are numbered automatically, 01 to 09, in the order they appear here.
   - `text` is the 1-2 words under the arrow. `fig` is the small figure next to it (leave '' for none).
   - `line` is the one sentence shown on desktop / laptop only (keep it under about 50 characters so it fits on 2 lines).
   - `phase` decides the colour of the arrow: r1 = mint, sl = blue, r2 = red, fin = gold.
   - The route winds like a snake, 3 arrows per row: 1-3 go right, 4-6 go left, 7-9 go right (keep exactly 9 steps).
   - The fee is taken from vibeathonData.js, so it stays the same everywhere.
   ===================================================================== */
import { FEE_DATA } from './vibeathonData';

const FEE = FEE_DATA.round1.amount;   // ₹200

export const HP_HEAD = {
  eyebrow: 'Step by step',
  title: 'How to participate',
};

// arrow colour (accent), the text colour on it (ink)
export const HP_PHASES = {
  r1: { accent: '#7cf2d4', rgb: '124,242,212', ink: '#04140a' },
  sl: { accent: '#4c8dff', rgb: '76,141,255', ink: '#ffffff' },
  r2: { accent: '#ff5468', rgb: '255,84,104', ink: '#ffffff' },
  fin: { accent: '#fbbc05', rgb: '251,188,5', ink: '#1a1200' },
};

// the turns of the route: which two steps each turn joins, and the round icon on it (a name from site/Icons.jsx).
// The two halves of a turn take the colours of the two steps it joins. The first turn is on the right, the second on the left.
export const HP_TURNS = [
  { from: 3, to: 4, icon: 'Check' },
  { from: 6, to: 7, icon: 'Clock' },
];

const STEPS = [
  { phase: 'r1', fig: `Pay\u00A0${FEE}`, text: 'Register', line: 'Fill the form, pay the team fee, and get the Round 1 submission link.' },
  { phase: 'r1', fig: '1 PS', text: 'Your PS', line: 'Pick 1 of 10 problem statements or submit your own Open Innovation PS.' },
  { phase: 'r1', fig: 'No PPT', text: 'Deploy & submit', line: 'Build a working frontend with 1 AI feature and submit your PS + Vercel & GitHub links.' },
  { phase: 'sl', fig: '75', text: 'Shortlist', line: 'The jury selects the Top 75 teams for Round 2.' },
  { phase: 'r2', fig: '12 hr', text: 'Online', line: 'Expand into a full-stack app during the 12-hour online sprint (24 Dec).' },
  { phase: 'r2', fig: '6 hr', text: 'Offline', line: 'Report at 9 AM on 26 Dec at Sipna COET, Amravati for the 6-hour finale.' },
  { phase: 'r2', fig: '', text: 'Code freeze', line: 'Stop coding at freeze time. No commits allowed after the deadline.' },
  { phase: 'fin', fig: '', text: 'Final', line: 'Demo your live app to judges at your desk (2 evaluations, no stage demo).' },
  { phase: 'fin', fig: '', text: 'Winner', line: 'Top 3 teams share ₹50,000+ in cash prizes and trophies.' },
];

// number every step once, here (not while the page draws): 01..09
export const HP_STEPS = STEPS.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, '0') }));

export const HP_CTA = {
  text: 'Ready to start?',
  button: 'Register now',
};
