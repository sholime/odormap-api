import { describe, expect, it } from 'vitest';
import { AREAS } from '../src/areas.js';
import { findAreaFor } from '@odormap/common';
import { roundLocation } from '../src/geo.js';

describe('findAreaFor', () => {
  it('puts the centre of Bačka Topola in its area', () => {
    expect(findAreaFor({ lat: 45.8155, lon: 19.6318 }, AREAS)?.areaId).toBe('backa-topola');
  });

  it('puts the centres of Novi Sad and Zrenjanin in their areas', () => {
    expect(findAreaFor({ lat: 45.2551, lon: 19.8452 }, AREAS)?.areaId).toBe('novi-sad');
    expect(findAreaFor({ lat: 45.3816, lon: 20.3903 }, AREAS)?.areaId).toBe('zrenjanin');
  });

  it('puts villages in the right area', () => {
    expect(findAreaFor({ lat: 45.9081, lon: 19.4483 }, AREAS)?.areaId).toBe('backa-topola'); // Pačir
    expect(findAreaFor({ lat: 45.2467, lon: 19.879 }, AREAS)?.areaId).toBe('novi-sad'); // Petrovaradin
    expect(findAreaFor({ lat: 45.4383, lon: 20.3 }, AREAS)?.areaId).toBe('zrenjanin'); // Elemir
  });

  it('leaves out a neighbouring municipality that the old box covered', () => {
    expect(findAreaFor({ lat: 45.7072, lon: 19.6658 }, AREAS)).toBeUndefined(); // Mali Iđoš
  });

  it('gives every place at most one area (the areas do not overlap)', () => {
    const corners = AREAS.flatMap((area) => area.boundary);
    for (const corner of corners) {
      const inside = AREAS.filter((area) => findAreaFor(corner, [area]));
      expect(inside.length).toBeLessThanOrEqual(1);
    }
  });

  it('finds no area for Belgrade', () => {
    expect(findAreaFor({ lat: 44.8125, lon: 20.4612 }, AREAS)).toBeUndefined();
  });
});

describe('roundLocation', () => {
  it('rounds to about 200 m (steps of 0.002 degrees)', () => {
    expect(roundLocation({ lat: 45.815549, lon: 19.631812 })).toEqual({ lat: 45.816, lon: 19.632 });
    expect(roundLocation({ lat: 45.8176, lon: 19.6338 })).toEqual({ lat: 45.818, lon: 19.634 });
  });
});
