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
      '[Client testimonial: two or three sentences about a completed project, e.g. what was installed, how the handover went and how the system has run since.]',
    name: '[Client name]',
    role: '[Role, e.g. Facility Manager]',
    company: '[Company]',
    system: '[Solution area]',
  },
  {
    quote: '[Client testimonial: one or two sentences.]',
    name: '[Client name]',
    role: '[Role]',
    company: '[Company]',
    system: '[Solution area]',
  },
  {
    quote: '[Client testimonial: one or two sentences.]',
    name: '[Client name]',
    role: '[Role]',
    company: '[Company]',
    system: '[Solution area]',
  },
];

export const isPlaceholder = (value: string): boolean => value.trim().startsWith('[');
