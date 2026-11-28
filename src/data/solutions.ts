import type { ImageMetadata } from 'astro';
import { quoteHrefFor } from './site';

// PLACEHOLDER photos: replace with client project photos (see src/assets/images/CREDITS.md).
import fireImage from '../assets/images/solution-fire-alarm-call-point.jpg';
import waterImage from '../assets/images/solution-water-clarifiers.jpg';
import valvesImage from '../assets/images/solution-valves-pipework.jpg';
import automationImage from '../assets/images/solution-automation-thermostat.jpg';
import poolImage from '../assets/images/solution-pool-villa.jpg';
import solarImage from '../assets/images/solution-solar-array.jpg';

/*
  Product and wording source: the client's brochures (images/ folder).
  Brand names printed on equipment in the brochures are deliberately left out
  until the client confirms partner status.
*/

export type SolutionWeight = 'feature' | 'standard' | 'minor';

export interface ScheduleGroup {
  group: string;
  items: string[];
}

export interface Highlight {
  title: string;
  detail: string;
}

export interface Solution {
  id: string;
  /** Short code shown on the sheet, e.g. FP for fire protection. */
  code: string;
  title: string;
  /** The brochure's own one-line positioning for this area. */
  tagline: string;
  benefit: string;
  scope: string[];
  /** Brochure claims, shown in the product schedule. */
  highlights?: Highlight[];
  /** Where the brochure says this area is used. */
  applications?: string[];
  /** Every item the brochure lists or shows for this area. */
  schedule: ScheduleGroup[];
  image: ImageMetadata;
  imageAlt: string;
  weight: SolutionWeight;
  quoteHref: string;
}

export const solutions: Solution[] = [
  {
    id: 'fire',
    code: 'FP',
    title: 'Fire Alarm & Fire Suppression',
    tagline: 'Complete fire detection and suppression solutions for people, assets and continuity.',
    benefit:
      'Early-warning detection, alarm panels and clean-agent gas suppression for data centers, industrial facilities, commercial buildings and infrastructure, with explosion-proof protection for hazardous areas.',
    scope: ['Detection', 'Alarm', 'Suppression', 'Integration', 'Explosion-proof'],
    highlights: [
      { title: 'Fire detection systems', detail: 'Early detection, higher protection.' },
      { title: 'Gas suppression', detail: 'Clean-agent solutions for critical assets.' },
      { title: 'Explosion-proof protection', detail: 'Reliable safety in hazardous areas.' },
    ],
    applications: ['Data centers', 'Industrial facilities', 'Commercial buildings', 'Infrastructure'],
    schedule: [
      {
        group: 'Detection',
        items: [
          'Smoke detectors',
          'Heat detectors',
          'Flame detectors',
          'Linear heat detection cable',
          'Manual call points and release stations',
        ],
      },
      {
        group: 'Alarm & control',
        items: [
          'Fire alarm control panels',
          'Gas extinguishing control panels',
          'Input / output and alarm modules',
          'System integration',
        ],
      },
      {
        group: 'Suppression',
        items: [
          'Clean-agent (HFC-227ea) gas cylinders',
          'Cabinet-type gas suppression units',
          'Discharge piping, fittings and nozzles',
          'Fire pumps',
        ],
      },
      {
        group: 'Hazardous areas',
        items: ['Explosion-proof detection and protection'],
      },
    ],
    image: fireImage,
    imageAlt: 'Red manual fire alarm call point mounted on a concrete wall below a fire alarm sign',
    weight: 'feature',
    quoteHref: quoteHrefFor('Fire alarm and suppression'),
  },
  {
    id: 'water',
    code: 'WW',
    title: 'Water, Wastewater & Environment',
    tagline: 'Water, wastewater and environment supplies and services.',
    benefit:
      'Softeners, filtration, reverse osmosis, dosing, a full range of pumps and SBR, MBBR and MBR treatment systems, supplied, installed and serviced as one package.',
    scope: ['Treatment equipment', 'Pumps', 'Filtration', 'SBR / MBBR / MBR'],
    schedule: [
      {
        group: 'Treatment & filtration',
        items: [
          'Water softeners',
          'FRP pressure vessels and media filters',
          'Reverse osmosis (RO) units',
          'Cartridge filter housings and cartridges',
          'Chemical and storage tanks',
          'Chemical dosing equipment',
          'Water treatment chemicals',
          'Water test kits',
        ],
      },
      {
        group: 'Pumps',
        items: [
          'Centrifugal',
          'Diaphragm',
          'Electromagnetic',
          'Jet',
          'Mixed flow',
          'Gear',
          'Piston',
          'Progressive cavity',
          'Plunger',
          'Screw',
          'Axial flow',
          'Valveless',
        ],
      },
      {
        group: 'Wastewater treatment',
        items: [
          'SBR: sequencing batch reactor',
          'MBBR: moving bed biofilm reactor',
          'MBR: membrane bioreactor',
        ],
      },
    ],
    image: waterImage,
    imageAlt: 'Aerial view of circular clarifier tanks at a wastewater treatment plant',
    weight: 'feature',
    quoteHref: quoteHrefFor('Water and wastewater'),
  },
  {
    id: 'valves',
    code: 'VC',
    title: 'Industrial Valves & Control Equipment',
    tagline: 'Steam and water valves, flow measurement and process instrumentation.',
    benefit:
      'Steam and water valves, flowmeters and pressure, temperature and level sensors, with the gaskets and heat insulation jackets that go with them.',
    scope: ['Steam & water valves', 'Flowmeters', 'P / T / level sensors', 'Gaskets & jackets'],
    schedule: [
      {
        group: 'Steam & water valves',
        items: [
          'Butterfly valves',
          'Globe valves',
          'Gate and knife gate valves',
          'Ball valves',
          'Safety and relief valves',
          'Steam traps',
          'Pneumatic control valves and actuators',
        ],
      },
      {
        group: 'Flow & instrumentation',
        items: ['Flowmeters', 'Pressure sensors', 'Temperature sensors', 'Level sensors and float switches'],
      },
      {
        group: 'Sealing & insulation',
        items: [
          'Spiral-wound gaskets and sealing rings',
          'Removable heat insulation jackets for valves, pumps and pipework',
        ],
      },
    ],
    image: valvesImage,
    imageAlt: 'White process pipes fitted with red handwheel valves against a painted wall',
    weight: 'standard',
    quoteHref: quoteHrefFor('Industrial valves and control equipment'),
  },
  {
    id: 'automation',
    code: 'BA',
    title: 'Smart Home, Building Automation & Security',
    tagline: 'Smart home, building automation and security solutions.',
    benefit:
      'One control layer for HVAC, lighting, power and door locks, with smart security and air-quality monitoring across the building.',
    scope: ['HVAC control', 'Smart lighting', 'Power & lock control', 'Smart security', 'Environment & health'],
    schedule: [
      {
        group: 'Control',
        items: [
          'Central touch control panels',
          'Smart wall switches and scene panels',
          'HVAC control: fresh air, air conditioning and floor heating',
        ],
      },
      {
        group: 'Lighting & power',
        items: ['Smart lighting control', 'Smart power control'],
      },
      {
        group: 'Security & access',
        items: ['Smart door locks (fingerprint and keypad)', 'Smart security cameras'],
      },
      {
        group: 'Environment & health',
        items: ['Air-quality monitors (PM2.5 / PM10)'],
      },
    ],
    image: automationImage,
    imageAlt: 'A hand adjusting a modern digital thermostat panel on a white wall',
    weight: 'standard',
    quoteHref: quoteHrefFor('Building automation and security'),
  },
  {
    id: 'pool',
    code: 'PT',
    title: 'Automatic Pool Water Treatment Box',
    tagline: 'Pump, filter, disinfection and control in one box. No equipment room needed.',
    benefit:
      'A fully automatic unit with 10 µm high-precision filtration and one-touch pool management. It sits beside the pool, so no equipment room is needed.',
    scope: ['Pump', 'Filter', 'Disinfection', 'Control'],
    schedule: [
      {
        group: 'In one unit',
        items: ['Pump', 'Filter: 10 µm high-precision filtration', 'Disinfection', 'Control: one-touch access'],
      },
      {
        group: 'Operating modes',
        items: [
          'Mode A: 6 cycles a day, 4 hours each',
          'Mode B: 3 cycles a day, 2 hours each',
          'Mode C: 1 cycle a day, 2 hours',
          'Cycle durations adjustable in settings',
        ],
      },
      {
        group: 'Built for',
        items: [
          'Intelligent, fully automatic operation',
          'Home and villa pools',
          'Poolside installation, no equipment room',
          'OEM / ODM supply',
        ],
      },
    ],
    image: poolImage,
    imageAlt: 'Residential swimming pool with lounge chairs and an umbrella beside a modern villa',
    weight: 'standard',
    quoteHref: quoteHrefFor('Automatic pool water treatment box'),
  },
  {
    id: 'renewables',
    code: 'RE',
    title: 'Renewable Energy & Power Monitoring',
    tagline: 'Renewable energy monitoring.',
    benefit: 'Dashboards that track solar and wind output in one view.',
    scope: ['Solar output', 'Wind output'],
    schedule: [
      {
        group: 'Monitoring',
        items: ['Solar output monitoring', 'Wind output monitoring', 'Live output dashboards'],
      },
    ],
    image: solarImage,
    imageAlt: 'Rows of solar panels on a grass field under a cloudy sky',
    weight: 'minor',
    quoteHref: quoteHrefFor('Renewable energy and power monitoring'),
  },
];
