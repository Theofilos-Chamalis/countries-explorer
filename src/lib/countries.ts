import cldr from 'cldr-core/supplemental/territoryInfo.json';
import source, { type Country as SourceCountry } from 'world-countries';
import type { CountrySummary } from './catalogue';
import { normalize, slugify } from './text';

export interface Country {
  code: string;
  numericCode: string;
  slug: string;
  name: string;
  officialName: string;
  nativeNames: string[];
  capital: string;
  region: string;
  subregion: string;
  population: number;
  area: number;
  languages: string[];
  currencies: string[];
  callingCodes: string[];
  domain: string;
  unMember: boolean;
  latitude: number;
  longitude: number;
  neighbours: string[];
}

const populations: Partial<Record<string, { _population: string }>> =
  cldr.supplemental.territoryInfo;

/** The source gives uninhabited islands a population of 1. */
const populationOf = (code: string): number => {
  const population = Number(populations[code]?._population ?? 0);
  return population > 1 ? population : 0;
};

const unique = (values: string[]): string[] => [...new Set(values)];

/** Countries that share +1 or +7 list every area code, so only the root is useful. */
const callingCodes = ({ root, suffixes }: SourceCountry['idd']): string[] => {
  if (!root) {
    return [];
  }
  return suffixes.length > 2 || root === '+7'
    ? [root]
    : suffixes.map((suffix) => `${root}${suffix}`);
};

const nativeNames = ({ name }: SourceCountry): string[] =>
  unique(Object.values(name.native).map(({ common }) => common)).filter(
    (nativeName) => nativeName !== name.common,
  );

const toCountry = (entry: SourceCountry): Country => ({
  code: entry.cca2,
  numericCode: entry.ccn3,
  slug: slugify(entry.name.common),
  name: entry.name.common,
  officialName: entry.name.official,
  nativeNames: nativeNames(entry),
  capital: entry.capital.filter(Boolean).join(', '),
  region: entry.region,
  subregion: entry.subregion,
  population: populationOf(entry.cca2),
  area: Math.max(entry.area, 0),
  languages: Object.values(entry.languages),
  currencies: Object.entries(entry.currencies).map(
    ([code, { name }]) => `${name} (${code})`,
  ),
  callingCodes: callingCodes(entry.idd),
  domain: entry.tld[0] ?? '',
  unMember: entry.unMember,
  latitude: entry.latlng[0],
  longitude: entry.latlng[1],
  neighbours: entry.borders,
});

const byName = new Intl.Collator('en').compare;

const entries = source.toSorted((first, second) =>
  byName(first.name.common, second.name.common),
);

export const countries: Country[] = entries.map(toCountry);

const bySlug = new Map(countries.map((country) => [country.slug, country]));
const byAlpha3 = new Map(
  entries.map((entry, index) => [entry.cca3, countries[index]]),
);

export const findCountry = (slug: string): Country | undefined =>
  bySlug.get(slug);

export const neighboursOf = ({ neighbours }: Country): Country[] =>
  neighbours
    .map((code) => byAlpha3.get(code))
    .filter((country) => country !== undefined)
    .toSorted((first, second) => byName(first.name, second.name));

export const rankOf = (
  country: Country,
  field: 'population' | 'area',
): number =>
  1 + countries.filter((other) => other[field] > country[field]).length;

export const summaries: CountrySummary[] = countries.map((country, index) => {
  const { slug, code, name, capital, region, population, area } = country;
  const { cca3, altSpellings } = entries[index];
  return {
    slug,
    code,
    name,
    capital,
    region,
    population,
    area,
    searchText: unique(
      [name, capital, code, cca3, ...altSpellings, ...country.nativeNames].map(
        normalize,
      ),
    ).join('\n'),
  };
});
