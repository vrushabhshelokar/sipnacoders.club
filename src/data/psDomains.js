// The 3 Vibe-A-Thon categories (shown under the Problem Statement Release card, site/PsDomains.jsx).
// They are the same 3 categories as in the Round 1 PDF (public/ps-vibeathon-r1-xxxxxxxxxx.pdf).
//
// PRIVATE UNTIL RELEASE: this file is not part of the normal page download. The browser fetches it only after the problem
// statement section has unlocked (the dashboard switch is Open). Before that nobody sees these words on the page.
//
// To change a category, edit its name / count / focus below. count = how many problem statements it holds (the total
// should match PS.count in data/problemStatement.js). The problem statement TITLES are not listed here on purpose:
// they stay inside the PDF.
export const PS_DOMAINS = [
  {
    name: 'Cybersecurity, Privacy & Digital Trust',
    count: 3,
    focus: 'Spotting deceptive ads, analysing scam evidence and finding exposed personal data.',
  },
  {
    name: 'Smart Governance & Public Services',
    count: 3,
    focus: 'Reporting road hazards, routing civic complaints and making public notices easy to understand.',
  },
  {
    name: 'Health, Food & Market Intelligence',
    count: 4,
    focus: 'Health reports, surplus food, store inventory and crop prices turned into clear decisions.',
  },
];
