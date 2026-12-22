import { applyCompanyTokens, type PersonaPack, type ResolvedCompanyContext } from './index';

/*
 * Planned future Finance track modules and lessons (placeholders):
 * - Missions: Multi-step monthly close orchestration (data checks, variance flags, and sign-off prep).
 * - Finance Ops Rep: Standing assistant that monitors hub budgets, routes commentary, and escalates threshold breaches.
 * - Executive Slides & Reports: Automated CFO close decks, downloadable variance spreadsheets, and board-ready visual assets.
 */

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildCockpitSvgDataUrl(companyName: string): string {
  const safeName = escapeXml(companyName.slice(0, 42));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750" role="img" aria-labelledby="title desc">
  <title id="title">${safeName}: Budget vs Actuals Cockpit</title>
  <desc id="desc">Executive finance dashboard mockup for ${safeName} showing New York (USD), London (GBP), and Zurich (CHF) hub variance cards, USD | GBP | CHF currency toggle, overspend alert queue, and Day-2 sign-off tracker.</desc>
  <defs>
    <filter id="cardShadow" x="-4%" y="-6%" width="108%" height="116%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#1D3557" flood-opacity="0.08"/>
    </filter>
    <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1D3557"/>
      <stop offset="100%" stop-color="#274775"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" rx="20" fill="#FAF7F2"/>
  <rect x="0" y="0" width="1200" height="84" rx="20" fill="url(#headerGrad)"/>
  <rect x="0" y="64" width="1200" height="20" fill="url(#headerGrad)"/>
  <rect x="36" y="22" width="40" height="40" rx="10" fill="#E9C46A"/>
  <path d="M48 50 L56 32 L64 50 M51 44 L61 44" stroke="#1D3557" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <text x="90" y="40" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="19" font-weight="700" fill="#FAF7F2">${safeName}</text>
  <text x="90" y="60" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#CBD5E1">Budget vs Actuals Cockpit · Monthly Close</text>
  <rect x="612" y="24" width="160" height="36" rx="18" fill="#FAF7F2" fill-opacity="0.14"/>
  <rect x="616" y="28" width="50" height="28" rx="14" fill="#FAF7F2"/>
  <text x="641" y="47" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#1D3557">USD</text>
  <text x="692" y="47" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">GBP</text>
  <text x="742" y="47" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">CHF</text>
  <rect x="786" y="24" width="176" height="36" rx="18" fill="#FAF7F2" fill-opacity="0.14"/>
  <circle cx="806" cy="42" r="5" fill="#E9C46A"/>
  <text x="820" y="47" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600" fill="#FAF7F2">Day-2 Close Active</text>
  <rect x="976" y="24" width="188" height="36" rx="18" fill="#E9C46A"/>
  <text x="1070" y="47" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#1D3557">2 of 3 Hubs Approved</text>
  <g filter="url(#cardShadow)">
    <rect x="36" y="108" width="268" height="96" rx="14" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <text x="58" y="136" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#64748B" letter-spacing="0.06em">TOTAL BUDGET (USD)</text>
    <text x="58" y="172" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="700" fill="#1D3557">$1,840,000</text>
    <text x="58" y="192" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Across 3 finance hubs</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="322" y="108" width="268" height="96" rx="14" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <text x="344" y="136" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#64748B" letter-spacing="0.06em">ACTUAL SPEND (USD)</text>
    <text x="344" y="172" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="700" fill="#1D3557">$1,908,000</text>
    <text x="344" y="192" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Normalized at Day-1 FX rate</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="608" y="108" width="268" height="96" rx="14" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <text x="630" y="136" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#64748B" letter-spacing="0.06em">NET VARIANCE</text>
    <text x="630" y="172" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="700" fill="#B91C1C">+$68,000</text>
    <rect x="780" y="150" width="76" height="24" rx="12" fill="#FEE2E2"/>
    <text x="818" y="166" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#B91C1C">+3.7%</text>
    <text x="630" y="192" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Threshold: ±10% or $10k</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="894" y="108" width="270" height="96" rx="14" fill="#1D3557"/>
    <text x="916" y="136" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#E9C46A" letter-spacing="0.06em">DAY-2 SIGN-OFF</text>
    <text x="916" y="172" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="700" fill="#FAF7F2">67% Ready</text>
    <text x="916" y="192" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#CBD5E1">1 New York note pending</text>
  </g>
  <text x="36" y="238" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#1D3557" letter-spacing="0.05em">HUB VARIANCE CARDS (LOCAL CURRENCY)</text>
  <g filter="url(#cardShadow)">
    <rect x="36" y="254" width="362" height="218" rx="16" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="1.5"/>
    <rect x="36" y="254" width="362" height="6" rx="3" fill="#DC2626"/>
    <text x="60" y="294" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="700" fill="#1D3557">New York Hub</text>
    <rect x="256" y="274" width="118" height="26" rx="13" fill="#FEE2E2"/>
    <text x="315" y="291" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#B91C1C">Needs Review</text>
    <text x="60" y="330" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#64748B">Budget: $680,000</text>
    <text x="218" y="330" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#64748B">Actual: $757,520</text>
    <text x="60" y="372" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="26" font-weight="700" fill="#B91C1C">+$77,520</text>
    <text x="196" y="370" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#B91C1C">(+11.4% USD)</text>
    <rect x="60" y="394" width="314" height="10" rx="5" fill="#F1ECE1"/>
    <rect x="60" y="394" width="314" height="10" rx="5" fill="#DC2626"/>
    <text x="60" y="432" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#1D3557">HVAC Maintenance · Note pending</text>
    <text x="60" y="452" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#B91C1C">Open POs + emergency chiller replacement.</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="419" y="254" width="362" height="218" rx="16" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <rect x="419" y="254" width="362" height="6" rx="3" fill="#2A9D8F"/>
    <text x="443" y="294" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="700" fill="#1D3557">London Hub</text>
    <rect x="659" y="274" width="98" height="26" rx="13" fill="#DCFCE7"/>
    <text x="708" y="291" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#166534">Approved</text>
    <text x="443" y="330" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#64748B">Budget: £480,000</text>
    <text x="601" y="330" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#64748B">Actual: £471,360</text>
    <text x="443" y="372" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="26" font-weight="700" fill="#166534">-£8,640</text>
    <text x="562" y="370" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#166534">(-1.8% GBP)</text>
    <rect x="443" y="394" width="314" height="10" rx="5" fill="#F1ECE1"/>
    <rect x="443" y="394" width="302" height="10" rx="5" fill="#2A9D8F"/>
    <text x="443" y="432" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#1D3557">Signed off · Within threshold</text>
    <text x="443" y="452" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Contractor renewals shifted to next quarter.</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="802" y="254" width="362" height="218" rx="16" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <rect x="802" y="254" width="362" height="6" rx="3" fill="#2A9D8F"/>
    <text x="826" y="294" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="700" fill="#1D3557">Zurich Hub</text>
    <rect x="1042" y="274" width="98" height="26" rx="13" fill="#DCFCE7"/>
    <text x="1091" y="291" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#166534">Approved</text>
    <text x="826" y="330" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#64748B">Budget: CHF 460,000</text>
    <text x="984" y="330" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#64748B">Actual: CHF 462,760</text>
    <text x="826" y="372" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="26" font-weight="700" fill="#166534">+CHF 2,760</text>
    <text x="990" y="370" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#166534">(+0.6% CHF)</text>
    <rect x="826" y="394" width="314" height="10" rx="5" fill="#F1ECE1"/>
    <rect x="826" y="394" width="312" height="10" rx="5" fill="#2A9D8F"/>
    <text x="826" y="432" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#1D3557">Signed off · Within threshold</text>
    <text x="826" y="452" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">All cost centers validated ahead of cutoff.</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="36" y="496" width="690" height="220" rx="16" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <text x="60" y="530" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="700" fill="#1D3557">Overspend Alert Queue</text>
    <text x="564" y="530" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#64748B">1 active exception</text>
    <line x1="60" y1="546" x2="702" y2="546" stroke="#EFECE4" stroke-width="1"/>
    <rect x="60" y="560" width="642" height="62" rx="10" fill="#FAF7F2"/>
    <rect x="74" y="576" width="84" height="26" rx="13" fill="#FEE2E2"/>
    <text x="116" y="593" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#B91C1C">New York</text>
    <text x="172" y="586" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#1D3557">HVAC Maintenance (+$77.5k / +11.4%)</text>
    <text x="172" y="606" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Open POs: $18.4k · Variance note required before CFO sign-off</text>
    <rect x="596" y="576" width="90" height="28" rx="8" fill="#1D3557"/>
    <text x="641" y="594" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#FAF7F2">Add Note</text>
    <rect x="60" y="636" width="642" height="62" rx="10" fill="#FAF7F2"/>
    <rect x="74" y="652" width="84" height="26" rx="13" fill="#DCFCE7"/>
    <text x="116" y="669" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#166534">London</text>
    <text x="172" y="662" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#1D3557">Cloud Infrastructure (-£8.6k / -1.8%)</text>
    <text x="172" y="682" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Open POs: £4.2k · Cleared and signed off by hub lead</text>
    <rect x="596" y="652" width="90" height="28" rx="8" fill="#DCFCE7"/>
    <text x="641" y="670" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#166534">Cleared</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="748" y="496" width="416" height="220" rx="16" fill="#FFFFFF" stroke="#E5E0D5" stroke-width="1"/>
    <text x="772" y="530" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="700" fill="#1D3557">Day-2 Sign-Off Tracker</text>
    <line x1="772" y1="546" x2="1140" y2="546" stroke="#EFECE4" stroke-width="1"/>
    <circle cx="786" cy="574" r="10" fill="#2A9D8F"/>
    <path d="M781 574 L785 578 L792 570" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="808" y="579" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#1D3557">Zurich hub signed off</text>
    <text x="1140" y="579" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#2A9D8F">08:30 CET</text>
    <circle cx="786" cy="614" r="10" fill="#2A9D8F"/>
    <path d="M781 614 L785 618 L792 610" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="808" y="619" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#1D3557">London hub signed off</text>
    <text x="1140" y="619" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#2A9D8F">09:15 GMT</text>
    <circle cx="786" cy="654" r="10" fill="#E9C46A"/>
    <circle cx="786" cy="654" r="4" fill="#1D3557"/>
    <text x="808" y="659" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600" fill="#1D3557">New York HVAC note pending</text>
    <text x="1140" y="659" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#92400E">Due 14:00 EST</text>
    <circle cx="786" cy="692" r="10" fill="#E5E0D5"/>
    <text x="808" y="697" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" fill="#64748B">CFO final sign-off</text>
    <text x="1140" y="697" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#64748B">Day 2 close</text>
  </g>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const prose = (text: string, company: ResolvedCompanyContext) => applyCompanyTokens(text, company, { boldCompany: true });
const plain = (text: string, company: ResolvedCompanyContext) => applyCompanyTokens(text, company, { boldCompany: false });

export const financePersonaPack: PersonaPack = {
  'replit-101/what-you-can-do-with-replit': (base, company) => ({
    ...base,
    introduction: [
      {
        text: 'For example, you can:',
        items: [
          'Research finance benchmarks, compare variance thresholds, and check sources.',
          'Summarize notes or pull updates from tools you choose to connect, like Google Workspace or Slack.',
          'Schedule recurring Routines, run multi-step Missions, or set up a standing Finance Ops Rep.',
          'Turn an idea into a working web app, like a Budget vs Actuals cockpit, that your team can try and improve.',
          'Create executive slide decks, downloadable spreadsheets, and visual assets for leadership updates.',
        ],
      },
      'The good news is that you don’t need technical or coding experience to get started. You describe what you want, review the result, and ask Replit for improvements.',
      {
        text: 'Before you begin, here’s what you’ll need:',
        items: [
          'Your Replit account, which you already have.',
          'A Google account, which includes Google Sheets. A personal or test account works well. Don’t have one? [Create a Google account](https://accounts.google.com/signup).',
        ],
      },
      prose(
        'We’ll connect Google Sheets later, in “Connect your tools,” so you don’t need to set anything up now. We’ll also give you fictional {{COMPANY}} budget details to practice with, so you don’t need to prepare your own.',
        company,
      ),
      {
        text: prose(
          company.isCustomCompany
            ? 'Throughout this course, you’ll build a monthly Budget vs Actuals Cockpit for {{COMPANY}}, using a three-hub practice scenario (New York, London, and Zurich) moving from late spreadsheets to Day-2 sign-off. Step by step, you’ll:'
            : 'Throughout this course, you’ll build a monthly Budget vs Actuals Cockpit for {{COMPANY}}, a fictional company with three finance hubs (New York, London, and Zurich) moving from late spreadsheets to Day-2 sign-off. Step by step, you’ll:',
          company,
        ),
        items: [
          'Brainstorm ways to catch overspends earlier and speed up monthly budget reporting.',
          'Connect Google Sheets, then ask Replit to import your Budget vs Actuals data for New York, London, and Zurich to power your cockpit.',
          'Create a multi-hub variance checklist and review tracker.',
          'Build and publish a Budget vs Actuals web app where hub leads can flag variances and submit commentary.',
          'Explore executive dashboard designs and create supporting visual assets.',
        ],
      },
      'Let’s get started!',
    ],
  }),

  'replit-101/from-conversation-to-outcome': (base, company) => ({
    ...base,
    summary: 'When you open Replit’s home screen, you’ll see a large prompt box.',
    openingImage: {
      src: '/images/replit-home-prompt.webp',
      alt: 'Replit home screen with the main prompt box highlighted.',
      caption: 'Start from Replit’s home screen prompt box.',
      source: '/images/replit-home-prompt.webp',
    },
    introduction: [
      'It’s one of the main ways you interact with Replit. Everything starts with a chat where you explain what you want to achieve.',
      prose(
        'In this lesson, you’ll brainstorm ways to fix late monthly budget reporting for {{COMPANY}}, choose one workflow, and ask for a concept image of the dashboard. Keep the same chat open so you can build on your ideas.',
        company,
      ),
      prose(
        'Feel free to use your own reporting scenario. If you don’t have one in mind, use the fictional {{COMPANY}} prompts below.',
        company,
      ),
    ],
    outcomes: [
      'Write a prompt to brainstorm monthly budget reporting workflows',
      'Choose a workflow direction with a follow-up',
      'Ask for an image to visualize your dashboard idea',
    ],
    sections: [
      {
        heading: 'Tell Replit what you have in mind',
        body: 'Write your request in the prompt box. That request is a prompt. Start with the goal and a few helpful details. You’re just asking for ideas for now. You’ll ask for the web app later.',
        prompt: plain(
          'I run monthly budget reviews for {{COMPANY}}, a company with three finance hubs (New York, London, and Zurich). Reports arrive late in spreadsheets and overspends are caught too late. Help me brainstorm four practical workflows to get to Day-2 sign-off.',
          company,
        ),
        afterPrompt: 'Replit thinks about your question first, then shares an answer. Read the suggestions and notice how your details give the ideas a direction.',
        exchange: {
          thinking: 'I need to brainstorm four practical monthly budget workflows for a three-hub finance team aiming for Day-2 sign-off.',
          intro: prose(
            'To get {{COMPANY}} to a reliable Day-2 sign-off across New York, London, and Zurich, you need to stop treating variance detection and data cleanup as month-end tasks. Here are four practical workflows that shift the heavy lifting earlier and remove spreadsheet bottlenecks:',
            company,
          ),
          labelSeparator: ': ',
          items: [
            {
              label: 'Mid-month overspend alerts (Day 15 and Day 25)',
              text: 'Connect your ERP or spend data to an automated check that compares month-to-date actuals plus open purchase orders against budget by hub and cost center. Flag any line trending more than 10% over budget and route it directly to the hub lead while there is still time to pause spend or prepare commentary.',
            },
            {
              label: 'Validated hub submission intake (Day 0 to Day 1)',
              text: 'Replace free-form spreadsheets with a single structured intake form or standardized upload that validates account codes, normalizes USD, GBP, and CHF to a single reporting rate, and requires a short explanation for any material variance before accepting the file. Hub leads fix formatting issues at submission instead of blocking consolidation.',
            },
            {
              label: 'Follow-the-sun close tracker (Day 0 to Day 2)',
              text: 'Sequence close milestones by time zone so Zurich and London submit and clear validation before New York starts its morning review. Track every hub’s deliverables in one live checklist with automated reminders two hours before each cutoff so late inputs surface immediately.',
            },
            {
              label: 'Exception-only Day-1 review pack (Day 1 to Day 2)',
              text: 'Auto-consolidate validated hub submissions into a concise sign-off brief that surfaces only material variances, hub commentary, and open risks. Leadership spends Day 2 reviewing exceptions and approving the close rather than reconciling raw spreadsheets.',
            },
          ],
          question: 'If you want to go deeper, we can map out a Day 0 to Day 2 timeline across your three time zones, or pick one of these workflows (such as the validated intake or mid-month alert rules) to design in detail.',
        },
      },
      {
        heading: 'Let’s choose a direction together',
        body: prose(
          'Read Replit’s suggestions and explore the ideas you like. For the rest of this course, we’ll pick the Budget vs Actuals Cockpit so our checklist, Routine, web app, and designs all follow the same {{COMPANY}} story. Reply in the same chat to continue.',
          company,
        ),
        prompt: plain(
          'Let’s go with a Budget vs Actuals Cockpit that combines the mid-month overspend alerts and the exception-only Day-1 review pack. Suggest three core views that make it easy for hub leads and the CFO to spot overspends quickly.',
          company,
        ),
        afterPrompt: prose(
          'Read the suggested views and ask for a simpler layout if you need one. You’re welcome to adapt this to your own team, while the examples from here on follow {{COMPANY}}.',
          company,
        ),
        exchange: {
          thinking: plain(
            'I need to design three focused views for the {{COMPANY}} Budget vs Actuals Cockpit so the CFO and New York, London, and Zurich hub leads can triage exceptions quickly.',
            company,
          ),
          intro: 'A Budget vs Actuals Cockpit works best when it separates executive triage from hub-level action. Here are three core views designed around how the CFO and the New York, London, and Zurich hub leads actually review spend:',
          labelSeparator: ': ',
          items: [
            {
              label: 'Executive Exception Overview (CFO View)',
              text: 'A consolidated summary showing company-wide and hub-by-hub budget versus actuals normalized to a single reporting currency (with a toggle for local USD, GBP, and CHF). Rather than listing every account, it surfaces only lines breaching your variance threshold (for example, over 10% or $10k), ranked by dollar impact, alongside each hub’s Day-1 readiness and sign-off status.',
            },
            {
              label: 'Hub Variance & Alert Queue (Hub Lead View)',
              text: 'A focused workspace filtered to a single hub that lists active mid-month overspend alerts and Day-1 exceptions. Each flagged row shows budget, actuals, and open purchase orders, with an inline commentary box so hub leads can explain variances, mark timing differences, or assign follow-ups right in the cockpit.',
            },
            {
              label: 'Line-Item & Trend Drill-Down (Shared Investigation View)',
              text: 'A detail drawer that opens when anyone clicks a flagged variance. It shows the underlying vendors, recent transactions, open POs, and a 6-month spend trend so the CFO and hub leads can tell in seconds whether an overspend is a one-off timing shift or a recurring run-rate issue.',
            },
          ],
          outro: 'Next, we can define the exact data fields and alert thresholds for these three views, or build a working prototype loaded with sample numbers for New York, London, and Zurich.',
        },
      },
      {
        heading: 'Picture the dashboard',
        body: 'Now ask for a concept image of the dashboard you chose. You don’t need to repeat the whole plan in the same chat.',
        prompt: plain(
          'Create a concept image of what this Budget vs Actuals Cockpit could look like for {{COMPANY}}, showing New York, London, and Zurich variance cards, an overspend alert queue, and Day-2 sign-off status.',
          company,
        ),
        afterPrompt: 'Look at the concept image. Does it fit your idea? You can ask for one change, such as highlighting flagged overspends more clearly or simplifying the top KPI strip. That’s a chat: describe, review, and refine.',
        exchange: {
          intro: prose(
            'Here is a concept mockup of the Budget vs Actuals Cockpit for {{COMPANY}}, bringing your three core views into one executive workspace:',
            company,
          ),
          tools: 'Used 3 tools',
          imageCard: {
            title: plain('{{COMPANY}}: Budget vs Actuals Cockpit', company),
            src: buildCockpitSvgDataUrl(company.companyName),
            alt: plain(
              'Concept mockup of the {{COMPANY}} Budget vs Actuals Cockpit showing New York (USD), London (GBP), and Zurich (CHF) variance cards, a USD, GBP, and CHF currency toggle, an overspend alert queue, and a Day-2 sign-off tracker.',
              company,
            ),
          },
          labelSeparator: ': ',
          items: [
            {
              label: 'Hub variance cards (New York, London, and Zurich)',
              text: 'Side-by-side budget versus actuals in local currency (with a global USD, GBP, and CHF toggle in the header), visual threshold bars, and instant status badges showing which hubs are approved versus needing review.',
            },
            {
              label: 'Overspend alert queue',
              text: 'A prioritized table of flagged cost centers showing dollar variance, open purchase orders, and status tags, with direct buttons for hub leads to add variance notes or open the line-item drill-down.',
            },
            {
              label: 'Day-2 sign-off tracker',
              text: 'A live follow-the-sun approval checklist showing Zurich and London signed off, New York pending a variance note on HVAC Maintenance, and CFO final sign-off queued for Day 2 close.',
            },
          ],
          outro: 'If this layout matches how you want your team to review monthly spend, we can adjust any of the columns or thresholds, or turn this concept into a live interactive app connected to your spreadsheet or ERP data.',
        },
      },
    ],
    quiz: [
      {
        prompt: 'What does the generated dashboard image show?',
        choices: [
          'Live numbers pulled automatically from your ERP',
          'A visual idea to review and refine',
          'A finalized audit report ready for filing',
        ],
        answer: 1,
      },
      {
        prompt: 'How do you refine a workflow idea you like?',
        choices: [
          'Accept everything without reviewing it',
          'Publish a web app first',
          'Ask a follow-up in the same chat',
        ],
        answer: 2,
      },
      {
        prompt: 'What helps Replit suggest relevant ideas?',
        choices: [
          'Your goal and helpful details',
          'Leaving out what you want',
          'Using technical vocabulary instead of a goal',
        ],
        answer: 0,
      },
    ],
  }),

  'replit-101/connect-your-tools': (base, company) => ({
    ...base,
    entryLink: 'https://replit.com/settings/integrations?connector=google-sheet',
    entryLabel: 'Click here to open Google Sheets in Integrations',
    entryIntro: 'First, open Google Sheets on Replit’s Integrations page. Keep this lesson open so you can follow along.',
    activityConfirmation: 'I have successfully connected Google Sheets to Replit.',
    summary: 'Connect Google Sheets to Replit so it can help with your monthly budget tracking. In this lesson, you’ll use the Integrations page, sign in with Google, and review the spreadsheet access you’re granting. You don’t need to connect Gmail or import or edit any spreadsheet yet.',
    outcomes: [
      'Find Google Sheets in the Integrations page',
      'Sign in with the intended Google account',
      'Review spreadsheet permissions before allowing access',
    ],
    sections: [
      {
        heading: 'Connect to Google Sheets',
        body: 'The button opened Google Sheets directly, so you can start at step 3. Steps 1 and 2 show how to find it yourself next time. Follow the steps in Replit and Google. Your screen may look slightly different, especially if you already have a connection.',
      },
      {
        heading: '1. Locate and open Integrations',
        body: 'On Replit’s home screen, find Integrations in the left sidebar and click it. This opens the integration library shown below.',
        image: {
          src: '/images/sheets-setup/sheets-step-1.webp',
          alt: 'Replit integration library with Integrations highlighted in the left sidebar.',
          caption: 'Step 1: Open Integrations from the left sidebar.',
          source: '/images/sheets-setup/sheets-step-1.webp',
        },
      },
      {
        heading: '2. Search for Sheets',
        body: 'In the search box at the top of the integration library, type Sheets. Select the Google Sheets card. If yours is already connected, check that it uses the intended Google account rather than connecting it again.',
        image: {
          src: '/images/sheets-setup/sheets-step-2.webp',
          alt: 'Integration library search results for Sheets, showing the Google Sheets card.',
          caption: 'Step 2: Search for Sheets and select Google Sheets.',
          source: '/images/sheets-setup/sheets-step-2.webp',
        },
      },
      {
        heading: '3. Click Log in',
        body: 'On the Google Sheets integration page, click Log in in the upper-right corner (next to Manage). This begins the connection flow.',
      },
      {
        heading: '4. Continue to Google Sheets',
        body: 'Read the connection dialog, then click Continue to Google Sheets. When Google opens, choose the Google account you want to connect and sign in if prompted. Check the account carefully before continuing.',
      },
      {
        heading: '5. Review and allow spreadsheet access',
        body: 'Read the permissions Google displays before clicking Allow. Google Sheets permissions can include viewing, editing, creating, and deleting spreadsheets in Google Drive, not just read-only access. Approve only if you trust Replit with the access shown and are permitted to grant it. Otherwise, cancel. After approval, return to Replit and check that Google Sheets is connected. Connecting does not itself create or share any files.',
      },
      {
        heading: 'Alternatively, ask Replit',
        body: 'You can also ask Replit to connect it for you. Click the prompt to copy it, then paste it into a Replit chat. Replit will guide you through the connection. You’ll still choose your Google account and review its permissions yourself. There’s no need to connect Gmail for this lesson.',
        prompt: plain(
          'Connect my Google Sheets so you can help me import monthly Budget vs Actuals data for {{COMPANY}}. Walk me through it, and tell me which permissions I’m granting before I approve.',
          company,
        ),
        chatPrompt: true,
        exchange: {
          intro: 'To connect Google Sheets, here is how it works: I will send a Google Sheets connection card in this chat. Click Connect to open Google’s sign-in and consent screen, review the requested permissions, and click Allow to finish connecting.',
          labelSeparator: ': ',
          items: [
            {
              label: 'View, create, and edit spreadsheets',
              text: prose(
                'Allows Replit to read your {{COMPANY}} monthly Budget vs Actuals workbook, inspect tabs and formulas, import sheet values, and update cells or formatting when you ask.',
                company,
              ),
            },
            {
              label: 'Spreadsheet file access in Google Drive (if shown)',
              text: 'Allows Replit to locate or create spreadsheets in Drive so it can open the right workbook. It does not grant access to other Google services like Gmail or Google Calendar.',
            },
            {
              label: 'Your controls',
              text: 'Nothing is shared until you click Allow. Before reading or modifying any spreadsheet data, Replit shows you what it plans to access or change, and you can disconnect Google Sheets anytime in Integrations settings or your Google Account security page.',
            },
          ],
          outro: prose(
            'Whenever you are ready, let me know and I will send the connection card so we can import your {{COMPANY}} budget data.',
            company,
          ),
        },
      },
    ],
    quiz: [
      base.quiz[0],
      base.quiz[1],
      {
        prompt: 'Does connecting Google Sheets automatically read or change your spreadsheets?',
        choices: [
          'Yes, it imports all of your spreadsheets immediately',
          'No, connecting grants access; reading or updating a spreadsheet is a separate request',
          'Yes, it shares your files with everyone in your contacts',
        ],
        answer: 1,
      },
    ],
  }),

  'replit-101/add-the-birthday-to-your-calendar': (base, company) => ({
    ...base,
    title: 'Import your budget data',
    navigationTitle: 'Use your tools',
    summary: prose(
      'Now that Google Sheets is connected, let’s put it to work. Before building the live Budget vs Actuals Cockpit dashboard later in this module, you’ll ask Replit to import monthly budget data for {{COMPANY}} from Google Sheets, calculate variances, and flag overspends automatically. This is a real action in a connected tool, not a copy-and-paste exercise.',
      company,
    ),
    activityConfirmation: 'I have successfully imported and checked my budget data from Google Sheets.',
    outcomes: [
      'Ask Replit to read and import data from a connected Google Sheet',
      'Review the imported numbers and verify them against the source sheet',
      'Understand how integrations let Replit pull live data into your workflow and dashboard',
    ],
    introduction: [
      prose(
        'Continue in your {{COMPANY}} budget-review chat with Google Sheets connected. You don’t need Gmail for this activity.',
        company,
      ),
      'Point Replit at a test Google Sheet with a Hub Summary tab containing three fictional rows: New York (USD, 150,000 budget, 167,100 actual, Unplanned HVAC maintenance), London (GBP, 85,000 budget, 83,470 actual), and Zurich (CHF, 75,000 budget, 75,450 actual). If you don’t have a practice sheet handy, create a quick 3-row test sheet in Google Sheets first.',
    ],
    sections: [
      {
        heading: '1. Ask Replit to import your budget data',
        body: 'Copy the prompt below, or write it in your own words. Name the spreadsheet and tab clearly, specify which hubs and variance threshold to check, and tell Replit not to edit the sheet yet.',
        prompt: plain(
          'Read the “Hub Summary” tab from my Google Sheet “{{COMPANY}} Monthly Budget vs Actuals (fictional)”. Import the rows for New York (USD), London (GBP), and Zurich (CHF), calculate each hub’s variance percentage, and flag any hub trending more than 10% over budget so we can use this data in our Budget vs Actuals Cockpit. Don’t edit the spreadsheet yet.',
          company,
        ),
        afterPrompt: 'In Replit, check the read request before approving: the spreadsheet name, tab name, and that it is read-only. When everything looks right, select Read spreadsheet on the approval card and click Submit. Try it on the example card above to continue.',
        exchange: {
          intro: prose(
            'I’ll read the Hub Summary tab from “{{COMPANY}} Monthly Budget vs Actuals (fictional)” without modifying any cells, then calculate each hub’s variance percentage and flag any overspend above 10%.',
            company,
          ),
          outro: 'Ready to read the Hub Summary tab once you confirm.',
        },
        approval: {
          question: 'Allow Replit to read “Hub Summary” from your Google Sheet?',
          options: ['Read spreadsheet', 'Do not read'],
          approve: 'Read spreadsheet',
          exchange: {
            intro: prose(
              'I read the Hub Summary tab from {{COMPANY}} Monthly Budget vs Actuals (fictional) and left the spreadsheet untouched. New York is the only hub trending more than 10% over budget, at +11.4% due to unplanned HVAC maintenance.',
              company,
            ),
            tools: 'Used 1 tool',
            labelSeparator: ': ',
            items: [
              {
                label: 'Flagged (>10% over)',
                text: 'New York (USD): Budget 150,000, Actual 167,100, Variance +17,100 (+11.4%), driven by unplanned HVAC maintenance.',
              },
              {
                label: 'Under budget',
                text: 'London (GBP): Budget 85,000, Actual 83,470, Variance -1,530 (-1.8%), on track.',
              },
              {
                label: 'Within tolerance',
                text: 'Zurich (CHF): Budget 75,000, Actual 75,450, Variance +450 (+0.6%), well below the 10% threshold.',
              },
            ],
            outro: 'These three hub records are ready to load into the Budget vs Actuals Cockpit whenever you want to build or update it.',
          },
        },
      },
      {
        heading: '2. Verify the imported numbers in Google Sheets',
        body: 'Open your spreadsheet in Google Sheets and compare each hub’s budget, actual spend, and variance against what Replit imported. Confirm that Replit read the intended tab and left every cell untouched. Checking the source sheet ensures your dashboard starts from verified numbers.',
        step: { label: 'Click here to open Google Sheets', href: 'https://sheets.google.com/' },
      },
      {
        heading: 'Optional: write variance commentary back to Google Sheets',
        body: 'Once you have verified the imported figures, you can also ask Replit to write status tags or variance notes back to your spreadsheet. Editing a live spreadsheet changes real financial records, so always ask Replit to preview the exact cell changes and wait for your confirmation before writing.',
        prompt: plain(
          'For the Hub Summary tab in “{{COMPANY}} Monthly Budget vs Actuals (fictional)”, prepare to add a Variance Status column flagging New York as “Needs Review (+11.4%)” and London and Zurich as “Approved”. Show me the exact cell changes first and wait for my confirmation before editing the spreadsheet.',
          company,
        ),
        afterPrompt: 'Review the proposed cell updates carefully before approving, then check the updated column in Google Sheets.',
        chatPrompt: true,
      },
      {
        heading: 'What did the integration make possible?',
        body: 'Without an integration, you would have to copy and paste budget rows into chat manually and risk stale or mistyped numbers. Connecting Google Sheets authorizes access to that service within the permissions you granted. Replit can then read live rows directly from your spreadsheet, calculate variances, and optionally write commentary back once you approve. Your prompt describes the action; the integration provides access to Google Sheets; verifying against the source sheet confirms the result.',
        items: [
          'Connection: you grant access to a particular Google account and its permitted Google Sheets actions.',
          'Request: you name the spreadsheet, tab, and rules clearly so Replit doesn’t have to guess.',
          'Review: you check whether the action is read-only or previews exact cell edits before approving.',
          'Result: you verify the imported figures and any approved updates directly in Google Sheets.',
        ],
      },
    ],
    quiz: [
      {
        prompt: 'What does the Google Sheets integration make possible here?',
        choices: [
          'Reading and importing live budget rows directly from a spreadsheet you authorized',
          'Automatically editing every spreadsheet in your Google Drive',
          'Pulling numbers without naming which sheet or tab to read',
        ],
        answer: 0,
      },
      {
        prompt: 'How do you verify that Replit imported the right numbers?',
        choices: [
          'Run the same prompt twice',
          'Compare the imported rows against the source tab in Google Sheets and confirm nothing was edited',
          'Assume the variance calculations match without checking the sheet',
        ],
        answer: 1,
      },
      {
        prompt: 'What should you do before asking Replit to write commentary back to a spreadsheet?',
        choices: [
          'Delete the original tab first',
          'Connect Gmail even when only updating Google Sheets',
          'Review the exact proposed cell changes and explicitly approve the update',
        ],
        answer: 2,
      },
    ],
  }),
};
