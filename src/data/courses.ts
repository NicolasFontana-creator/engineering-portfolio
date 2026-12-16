import { coursework, digitalLabs } from './projects';
import { powerLabs } from './powerElectronics';
import { televisionWorks } from './television';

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
    works: televisionWorks,
    icon: 'tv',
    year: '2026',
    summary: [
      'CATV/HFC, televisión terrestre y satelital, sensores y compresión de video.',
      'CATV/HFC, terrestrial and satellite TV, sensors and video compression.',
    ],
  },
] as const;
