import { describe, expect, it } from 'vitest';
import {
  filterCountries,
  NO_FILTERS,
  readFilters,
  writeFilters,
} from '@/lib/catalogue';
import { summaries } from '@/lib/countries';

const search = (query: string) =>
  filterCountries(summaries, { ...NO_FILTERS, query }).map(({ name }) => name);

describe('search', () => {
  it.each([
    ['a name', 'greece', 'Greece'],
    ['a name without its accents', 'aland', 'Åland Islands'],
    ['a capital', 'reykjavik', 'Iceland'],
    ['a code', 'GRC', 'Greece'],
    ['the local name', 'ελλάδα', 'Greece'],
    ['extra spaces', '  new zealand ', 'New Zealand'],
  ])('finds a country by %s', (_, query, expected) => {
    expect(search(query)).toContain(expected);
  });

  it('finds nothing for nonsense', () => {
    expect(search('zzzz')).toEqual([]);
  });

  it('keeps only the chosen region', () => {
    const found = filterCountries(summaries, {
      ...NO_FILTERS,
      region: 'Oceania',
    });

    expect(new Set(found.map(({ region }) => region))).toEqual(
      new Set(['Oceania']),
    );
  });

  it('sorts by size, largest first', () => {
    const populations = filterCountries(summaries, {
      ...NO_FILTERS,
      sort: 'population',
    }).map(({ population }) => population);
    expect(populations).toEqual(populations.toSorted((a, b) => b - a));

    expect(
      filterCountries(summaries, { ...NO_FILTERS, sort: 'area' })[0].name,
    ).toBe('Russia');
  });
});

describe('filters in the address', () => {
  it('survive a round trip', () => {
    const filters = {
      query: 'são tomé & co',
      region: 'Africa',
      sort: 'area',
    } as const;

    expect(readFilters(new URLSearchParams(writeFilters(filters)))).toEqual(
      filters,
    );
    expect(writeFilters(NO_FILTERS)).toBe('');
  });

  it('ignore values that do not exist', () => {
    expect(
      readFilters(new URLSearchParams('region=Atlantis&sort=toString')),
    ).toEqual(NO_FILTERS);
  });
});
