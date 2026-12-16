import { normalize } from './text';

export const REGIONS = [
  'Africa',
  'Americas',
  'Antarctic',
  'Asia',
  'Europe',
  'Oceania',
] as const;

export const SORTS = {
  name: 'By name',
  population: 'By population',
  area: 'By area',
} as const;

export type Region = (typeof REGIONS)[number];
export type Sort = keyof typeof SORTS;

/** The part of a country that the browser needs to list, search and sort. */
export interface CountrySummary {
  slug: string;
  code: string;
  name: string;
  capital: string;
  region: string;
  population: number;
  area: number;
  searchText: string;
}

export interface Filters {
  query: string;
  region: Region | null;
  sort: Sort;
}

export const NO_FILTERS: Filters = { query: '', region: null, sort: 'name' };

const isRegion = (value: string | null): value is Region =>
  REGIONS.some((region) => region === value);

const isSort = (value: string | null): value is Sort =>
  value !== null && Object.hasOwn(SORTS, value);

export const readFilters = (params: URLSearchParams): Filters => {
  const region = params.get('region');
  const sort = params.get('sort');
  return {
    query: params.get('q') ?? '',
    region: isRegion(region) ? region : null,
    sort: isSort(sort) ? sort : 'name',
  };
};

export const writeFilters = ({ query, region, sort }: Filters): string => {
  const params = new URLSearchParams();
  if (query) {
    params.set('q', query);
  }
  if (region) {
    params.set('region', region);
  }
  if (sort !== 'name') {
    params.set('sort', sort);
  }
  return params.toString();
};

export const filterCountries = (
  countries: CountrySummary[],
  { query, region, sort }: Filters,
): CountrySummary[] => {
  const wanted = normalize(query.trim());
  const found = countries.filter(
    (country) =>
      (!region || country.region === region) &&
      country.searchText.includes(wanted),
  );
  return sort === 'name'
    ? found
    : found.toSorted((first, second) => second[sort] - first[sort]);
};
