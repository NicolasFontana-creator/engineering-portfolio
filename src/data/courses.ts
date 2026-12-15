import { coursework, digitalLabs } from './projects';
import { powerLabs } from './powerElectronics';
import { televisionProject } from './television';

const [digital, power, tv] = coursework;
export const courses = [
  { subject: digital, works: digitalLabs, icon: 'chip', year: '2026', summary: digital.description },
  {
    subject: power,
    works: powerLabs,
    icon: 'bolt',
    year: '2024',
    summary: [
      'Tiristores, convertidores Buck e inversores.',
      'Thyristors, buck converters and inverters.',
    ],
  },
  {
    subject: tv,
    works: [televisionProject],
    icon: 'tv',
    year: '2026',
    summary: [
      'CATV/HFC, televisión digital terrestre y satelital.',
      'CATV/HFC, digital terrestrial and satellite television.',
    ],
  },
] as const;
