// Towns or regions the app covers.
// Adding a town means adding an entry here and deploying.

import type { Area, Polygon } from '@odormap/common';
import { backaTopola, noviSad, zrenjanin } from './area-boundaries.js';

export const AREAS: Area[] = [
  {
    areaId: 'backa-topola',
    name: 'Bačka Topola',
    // The real boundary of the municipality, with its villages.
    boundary: toPolygon(backaTopola),
    languages: ['sr', 'hu'],
    timezone: 'Europe/Belgrade',
    active: true,
  },
  {
    areaId: 'novi-sad',
    name: 'Novi Sad',
    // The real boundary of the city, with its villages.
    boundary: toPolygon(noviSad),
    languages: ['sr', 'hu'],
    timezone: 'Europe/Belgrade',
    active: true,
  },
  {
    areaId: 'zrenjanin',
    name: 'Zrenjanin',
    // The real boundary of the city, with its villages.
    boundary: toPolygon(zrenjanin),
    languages: ['sr', 'hu'],
    timezone: 'Europe/Belgrade',
    active: true,
  },
];

function toPolygon(points: [number, number][]): Polygon {
  return points.map(([lat, lon]) => ({ lat, lon }));
}

export function getArea(areaId: string): Area | undefined {
  return AREAS.find((area) => area.areaId === areaId);
}
