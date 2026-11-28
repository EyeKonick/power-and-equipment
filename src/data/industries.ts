import type { ImageMetadata } from 'astro';
import { quoteHrefFor } from './site';

// PLACEHOLDER photos: replace with client project photos (see src/assets/images/CREDITS.md).
import commercialImage from '../assets/images/industry-commercial-towers.jpg';
import manufacturingImage from '../assets/images/industry-manufacturing-line.jpg';
import energyImage from '../assets/images/industry-energy-dam.jpg';
import oilGasImage from '../assets/images/industry-oil-gas-offshore-rig.jpg';

export interface Industry {
  id: string;
  title: string;
  /** What the systems in this sector have to cope with. */
  note: string;
  subSectors: string[];
  image: ImageMetadata;
  imageAlt: string;
  quoteHref: string;
}

export const industries: Industry[] = [
  {
    id: 'commercial',
    title: 'Commercial Buildings',
    note: 'Fire, water and building controls for occupied, always-open properties.',
    subSectors: ['Office complexes', 'Malls', 'Hospitals', 'Multi-use developments'],
    image: commercialImage,
    imageAlt: 'Upward view of high-rise commercial towers',
    quoteHref: quoteHrefFor('Commercial buildings'),
  },
  {
    id: 'manufacturing',
    title: 'Industrial Manufacturing',
    note: 'Process valves, instrumentation and wastewater for production lines.',
    subSectors: ['Car assembly', 'Beverage', 'Brewery', 'Ice cream', 'Food plants'],
    image: manufacturingImage,
    imageAlt: 'Automated assembly line machinery inside a large factory hall',
    quoteHref: quoteHrefFor('Industrial manufacturing'),
  },
  {
    id: 'energy',
    title: 'Energy & Heavy Industries',
    note: 'Steam, water and fire protection for generating plants.',
    subSectors: ['Coal', 'Hydro', 'Geothermal', 'Solar'],
    image: energyImage,
    imageAlt: 'Curved concrete hydroelectric dam holding back a lake between forested hills',
    quoteHref: quoteHrefFor('Energy and heavy industries'),
  },
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    note: 'Explosion-proof protection and controls for hazardous areas.',
    subSectors: ['Offshore drilling', 'Refineries', 'Pipelines', 'Gas processing'],
    image: oilGasImage,
    imageAlt: 'Offshore oil platform standing in open sea',
    quoteHref: quoteHrefFor('Oil and gas'),
  },
];
