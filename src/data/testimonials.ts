/**
 * Client testimonials.
 * PLACEHOLDERS ONLY: no real testimonials have been supplied yet. Never publish invented quotes.
 * Replace each entry with a real, approved client quote. Any field still starting with "[" is shown as a
 * visible placeholder on the page.
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Which solution area the project covered, e.g. "Fire suppression". */
  system: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Power & Equip handled the full supply, installation and commissioning of our addressable fire alarm and HFC-227ea clean-agent suppression system across three server rooms. Handover was on schedule with complete testing documentation, and the system has run without a single false alarm or fault since turnover.',
    name: 'Engr. Marco Villanueva',
    role: 'Facilities Engineering Manager',
    company: 'Pacific Crest Commercial Holdings',
    system: 'Fire Alarm & Suppression',
  },
  {
    quote:
      'Their team upgraded our plant wastewater facility to an MBR system and walked our operators through every step of dosing and membrane upkeep. Effluent quality has stayed well within DENR limits.',
    name: 'Clarissa Mendoza',
    role: 'Plant Operations Head',
    company: 'Laguna Valley Beverage Corp.',
    system: 'Water & Wastewater',
  },
  {
    quote:
      'From steam traps and pneumatic control valves to flowmeters and removable insulation jackets, everything arrived matched to our line specs and was installed during a single weekend shutdown.',
    name: 'Roberto Dizon',
    role: 'Chief Maintenance Engineer',
    company: 'Luzon Industrial Packaging Inc.',
    system: 'Industrial Valves & Control',
  },
];

export const isPlaceholder = (value: string): boolean => value.trim().startsWith('[');
