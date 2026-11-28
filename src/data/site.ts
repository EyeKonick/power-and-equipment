/**
 * Single source of truth for company and contact details.
 * Anything in [square brackets] is a PLACEHOLDER the client must supply.
 */

const phoneE164 = '+639174432471';
const email = 'powerandequipment@gmail.com';

const quoteBody = [
  'Hello Power & Equip,',
  '',
  'I would like a quote for:',
  '',
  'Company:',
  'Site / project location:',
  'System or equipment needed:',
  'Target schedule:',
  '',
  'Thank you.',
].join('\n');

/** Quote email pre-filled with a topic, e.g. "Quote request: Oil & Gas". */
export const quoteHrefFor = (topic: string): string =>
  `mailto:${email}?subject=${encodeURIComponent(`Quote request: ${topic}`)}`;

export interface SocialLink {
  name: string;
  /** Set to a full URL once known. While null, the footer shows the placeholder label. */
  url: string | null;
  placeholder: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: 'Power and Equipment Consultants Center',
  shortName: 'Power & Equip',
  brandLine: 'SQS @ Your Service',
  brandPromise:
    'Safety is our first concern, quality of service is what we deliver, satisfaction is our commitment.',
  city: 'Metro Manila',
  country: 'Philippines',
  url: 'https://www.powerandequip.com',
  websiteLabel: 'www.powerandequip.com',

  description:
    'Power and Equipment Consultants Center supplies, installs and maintains MEPF, fire protection, water and wastewater, industrial valve and building automation systems in Metro Manila, Philippines.',

  phone: {
    display: '+63 917 443 2471',
    href: `tel:${phoneE164}`,
  },
  whatsapp: {
    display: '+63 917 443 2471',
    href: 'https://wa.me/639174432471',
  },
  email: {
    address: email,
    href: `mailto:${email}`,
  },
  quote: {
    label: 'Request a Quote',
    href: `mailto:${email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(quoteBody)}`,
  },

  // ---- MOCKUP DETAILS: replace with final client details before launch ----
  address: 'Unit 408, Emerald Ave., Ortigas Center, Pasig City, Metro Manila',
  hours: 'Mon–Fri, 8:00 AM – 5:30 PM',
  yearsInBusiness: '15+ years',
  certifications: 'PCAB Licensed · UL / FM Listed Systems',
  socials: [
    { name: 'Facebook', url: 'https://www.facebook.com/powerandequip', placeholder: 'Facebook' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/powerandequip', placeholder: 'LinkedIn' },
  ] satisfies SocialLink[],

  nav: [
    { label: 'Solutions', href: '#solutions' },
    { label: 'Products', href: '#schedule' },
    { label: 'Industries', href: '#industries' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  pillars: [
    {
      key: 'safety',
      letter: 'S',
      title: 'Safety',
      body: 'Safety comes first on every job. Each system is specified, installed and tested to protect the people and assets around it.',
    },
    {
      key: 'quality',
      letter: 'Q',
      title: 'Quality',
      body: 'Quality of service is what we deliver: the right equipment for the duty, installed cleanly and handed over ready to run.',
    },
    {
      key: 'satisfaction',
      letter: 'S',
      title: 'Satisfaction',
      body: 'Your satisfaction is our commitment, from the first quote through every maintenance visit that follows.',
    },
  ],

  servicePromises: [
    {
      title: 'Certified supplies',
      body: 'Equipment sourced to your specification, from detectors and suppression cylinders to valves, flowmeters and membrane systems.',
    },
    {
      title: 'Expert installation',
      body: 'Equipment installed, connected and commissioned on site by a technical team that knows the system it is fitting.',
    },
    {
      title: 'Maintenance services',
      body: 'Scheduled maintenance and repair that keep fire, water and control systems working the way they were designed to.',
    },
  ],
} as const;

export type Site = typeof site;
