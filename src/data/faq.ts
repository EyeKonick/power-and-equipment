/**
 * Quick-answer assistant content. Every answer is built from site.ts, solutions.ts and industries.ts,
 * so the assistant never says anything the page doesn't.
 * keywords: lower-case words or short phrases that point to this answer.
 */
import { site, quoteHrefFor } from './site';
import { solutions } from './solutions';
import { industries } from './industries';

export interface FaqLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Faq {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  links?: FaqLink[];
  /** Show as a suggested question chip when the assistant opens. */
  suggested?: boolean;
}

const known = (value: string): boolean => !value.trim().startsWith('[');
const byId = (id: string) => solutions.find((s) => s.id === id);
/** Lower-case the first letter for mid-sentence use, but leave acronyms (HVAC, SBR, RO) alone. */
const lc = (text: string): string =>
  /^[A-Z][A-Z0-9]/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
const items = (id: string, group: string): string =>
  (byId(id)?.schedule.find((g) => g.group === group)?.items ?? []).map(lc).join(', ');

const quoteLink: FaqLink = { label: site.quote.label, href: site.quote.href };
const callLink: FaqLink = { label: `Call ${site.phone.display}`, href: site.phone.href };
const whatsappLink: FaqLink = { label: 'WhatsApp us', href: site.whatsapp.href, external: true };

export const faqs: Faq[] = [
  {
    id: 'supply',
    question: 'What do you supply?',
    suggested: true,
    keywords: ['supply', 'sell', 'offer', 'products', 'services', 'what do you do', 'catalog', 'catalogue', 'equipment', 'solutions'],
    answer: `We supply, install and maintain equipment in six areas: ${solutions.map((s) => s.title).join('; ')}.`,
    links: [{ label: 'See the product schedule', href: '#schedule' }, quoteLink],
  },
  {
    id: 'quote',
    question: 'How do I get a quote?',
    suggested: true,
    keywords: ['quote', 'quotation', 'price', 'pricing', 'cost', 'how much', 'estimate', 'rfq', 'proposal', 'budget'],
    answer:
      'Prices depend on the equipment and the site, so every job is quoted. Email us the drawings, the equipment list or simply the problem, with your company, site location and target schedule, and we will come back to you with a quote. You can also call or WhatsApp us.',
    links: [quoteLink, callLink, whatsappLink],
  },
  {
    id: 'install',
    question: 'Do you install and maintain the equipment?',
    suggested: true,
    keywords: ['install', 'installation', 'maintain', 'maintenance', 'service', 'repair', 'commission', 'support', 'after sales', 'warranty'],
    answer: `Yes. ${site.servicePromises.map((p) => `${p.title}: ${p.body}`).join(' ')}`,
    links: [quoteLink],
  },
  {
    id: 'industries',
    question: 'Which industries do you work with?',
    keywords: ['industry', 'industries', 'sector', 'sectors', 'clients', 'who do you work', 'factory', 'plant', 'building', 'hospital', 'mall', 'refinery'],
    answer: `We serve ${industries
      .map((i) => `${i.title} (${i.subSectors.map(lc).join(', ')})`)
      .join('; ')}.`,
    links: [{ label: 'See industries', href: '#industries' }],
  },
  {
    id: 'fire',
    question: 'What fire protection do you offer?',
    suggested: true,
    keywords: ['fire', 'alarm', 'suppression', 'detector', 'smoke', 'clean agent', 'fm200', 'fm-200', 'hfc', 'gas suppression', 'extinguish', 'explosion', 'data center', 'server room'],
    answer: `Complete fire detection and suppression: ${items('fire', 'Detection')}; ${items('fire', 'Alarm & control')}; ${items('fire', 'Suppression')}; and explosion-proof protection for hazardous areas. Typical applications are ${(byId('fire')?.applications ?? []).map(lc).join(', ')}.`,
    links: [{ label: 'Quote for fire protection', href: quoteHrefFor('Fire alarm and suppression') }],
  },
  {
    id: 'water',
    question: 'Do you handle water and wastewater treatment?',
    keywords: ['water', 'wastewater', 'sewage', 'stp', 'wtp', 'treatment', 'sbr', 'mbbr', 'mbr', 'membrane', 'ro', 'reverse osmosis', 'softener', 'filter', 'filtration', 'pump', 'pumps', 'dosing', 'environment'],
    answer: `Yes. Treatment and filtration: ${items('water', 'Treatment & filtration')}. Pumps: ${items('water', 'Pumps')}. Wastewater systems: ${items('water', 'Wastewater treatment')}.`,
    links: [{ label: 'Quote for water / wastewater', href: quoteHrefFor('Water and wastewater') }],
  },
  {
    id: 'valves',
    question: 'What valves and instruments do you carry?',
    keywords: ['valve', 'valves', 'steam', 'flowmeter', 'flow meter', 'sensor', 'pressure', 'temperature', 'level', 'gasket', 'insulation', 'jacket', 'actuator', 'steam trap', 'instrument'],
    answer: `Valves: ${items('valves', 'Steam & water valves')}. Instruments: ${items('valves', 'Flow & instrumentation')}. Plus ${items('valves', 'Sealing & insulation')}.`,
    links: [{ label: 'Quote for valves', href: quoteHrefFor('Industrial valves and control equipment') }],
  },
  {
    id: 'automation',
    question: 'Do you do smart home and building automation?',
    keywords: ['smart', 'home', 'automation', 'bms', 'hvac', 'lighting', 'lock', 'security', 'camera', 'cctv', 'air quality', 'pm2.5', 'access'],
    answer: `Yes: ${(byId('automation')?.schedule.flatMap((g) => g.items) ?? []).map(lc).join(', ')}.`,
    links: [{ label: 'Quote for automation', href: quoteHrefFor('Building automation and security') }],
  },
  {
    id: 'pool',
    question: 'How does the pool treatment box work?',
    keywords: ['pool', 'swimming', 'chlorine', 'disinfection', 'pool box', 'villa'],
    answer: `${byId('pool')?.benefit} Operating modes: ${items('pool', 'Operating modes')}.`,
    links: [{ label: 'Quote for the pool box', href: quoteHrefFor('Automatic pool water treatment box') }],
  },
  {
    id: 'renewables',
    question: 'Do you monitor solar or wind power?',
    keywords: ['solar', 'wind', 'renewable', 'energy', 'monitoring', 'dashboard', 'power monitoring'],
    answer: `Yes. ${byId('renewables')?.benefit}`,
    links: [{ label: 'Quote for monitoring', href: quoteHrefFor('Renewable energy and power monitoring') }],
  },
  {
    id: 'location',
    question: 'Where are you located and when are you open?',
    keywords: ['where', 'location', 'located', 'address', 'office', 'visit', 'hours', 'open', 'opening', 'manila', 'philippines'],
    answer: [
      `We are based in ${site.city}, ${site.country}.`,
      known(site.address) ? `Office: ${site.address}.` : 'Call or message us for our office address.',
      known(site.hours) ? `Hours: ${site.hours}.` : '',
    ]
      .filter(Boolean)
      .join(' '),
    links: [callLink, whatsappLink],
  },
  {
    id: 'contact',
    question: 'How can I contact you?',
    suggested: true,
    keywords: ['contact', 'phone', 'call', 'number', 'email', 'mail', 'whatsapp', 'reach', 'talk', 'speak', 'hotline'],
    answer: `Call or WhatsApp ${site.phone.display}, or email ${site.email.address}.`,
    links: [callLink, whatsappLink, { label: 'Email us', href: site.email.href }],
  },
];

export const fallback = {
  answer: `I don't have a ready answer for that. Our team can help directly: call or WhatsApp ${site.phone.display}, or email ${site.email.address}.`,
  links: [quoteLink, callLink, whatsappLink],
};

export const greeting =
  'Hi! I answer common questions about our equipment and services. Pick a question or type your own.';
