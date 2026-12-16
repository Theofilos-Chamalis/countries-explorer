import { describe, expect, it } from 'vitest';
import { REGIONS } from '@/lib/catalogue';
import { countries, findCountry, neighboursOf, rankOf } from '@/lib/countries';
import { markCountry } from '@/lib/world-map';

const country = (slug: string) => {
  const found = findCountry(slug);
  if (!found) {
    throw new Error(`No country called ${slug}`);
  }
  return found;
};

describe('country data', () => {
  it('gives every country its own address and a known region', () => {
    expect(new Set(countries.map(({ slug }) => slug)).size).toBe(250);
    expect(new Set(countries.map(({ region }) => region))).toEqual(
      new Set(REGIONS),
    );
  });

  it('lists neighbours by name', () => {
    expect(neighboursOf(country('greece')).map(({ name }) => name)).toEqual([
      'Albania',
      'Bulgaria',
      'North Macedonia',
      'Türkiye',
    ]);
  });

  it.each([
    ['greece', ['+30']],
    ['canada', ['+1']],
    ['kazakhstan', ['+7']],
    ['vatican-city', ['+3906698', '+379']],
    ['antarctica', []],
  ])('gives %s its calling code', (slug, expected) => {
    expect(country(slug).callingCodes).toEqual(expected);
  });

  it('ranks countries', () => {
    expect(rankOf(country('russia'), 'area')).toBe(1);
  });
});

describe('world map', () => {
  it('outlines large countries and points at small ones', () => {
    expect(markCountry(country('brazil'))).toMatchObject({ isSmall: false });
    expect(markCountry(country('monaco'))).toMatchObject({
      path: null,
      isSmall: true,
    });
  });
});
