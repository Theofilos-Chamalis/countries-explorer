'use client';

import { ChevronDown, Search, X } from 'lucide-react';
import { useDeferredValue } from 'react';
import {
  type CountrySummary,
  filterCountries,
  type Filters,
  NO_FILTERS,
  REGIONS,
  SORTS,
} from '@/lib/catalogue';
import { CountryGrid } from './country-grid';
import { useFilters } from './use-filters';

export const Explorer = ({ countries }: { countries: CountrySummary[] }) => {
  const [filters, changeFilters] = useFilters();
  return (
    <ExplorerView
      countries={countries}
      filters={filters}
      onChange={changeFilters}
    />
  );
};

interface ExplorerViewProps {
  countries: CountrySummary[];
  filters?: Filters;
  onChange?: (filters: Filters) => void;
}

export const ExplorerView = ({
  countries,
  filters = NO_FILTERS,
  onChange,
}: ExplorerViewProps) => {
  const found = filterCountries(countries, useDeferredValue(filters));
  const change = (changes: Partial<Filters>) =>
    onChange?.({ ...filters, ...changes });

  return (
    <>
      <search className="sticky top-0 z-10 -mx-4 mb-6 flex flex-col gap-3 bg-page/95 px-4 py-3 sm:-mx-8 sm:px-8 lg:flex-row lg:items-center">
        <div className="relative lg:w-80">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-3 left-3.5 size-5 text-quiet"
          />
          <input
            type="search"
            aria-label="Search countries"
            placeholder="Country, capital or code"
            autoComplete="off"
            value={filters.query}
            onChange={(event) => change({ query: event.target.value })}
            className="h-11 w-full rounded-full border border-line bg-raised px-11 placeholder:text-quiet [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => change({ query: '' })}
              className="absolute top-0 right-0 grid size-11 cursor-pointer place-items-center rounded-full text-quiet hover:text-ink"
            >
              <X aria-hidden className="size-4" />
            </button>
          )}
        </div>

        <div className="flex gap-3 lg:grow lg:justify-between">
          <fieldset className="hidden flex-wrap items-center gap-1 md:flex">
            <legend className="sr-only">Region</legend>
            {[null, ...REGIONS].map((region) => (
              <button
                key={region}
                type="button"
                aria-pressed={filters.region === region}
                onClick={() => change({ region })}
                className="h-11 cursor-pointer rounded-full px-4 font-medium hover:bg-line/60 aria-pressed:bg-ink aria-pressed:text-page"
              >
                {region ?? 'All'}
              </button>
            ))}
          </fieldset>
          <Select
            label="Region"
            className="grow md:hidden"
            value={filters.region ?? ''}
            options={[['', 'All regions'], ...REGIONS.map((r) => [r, r])]}
            onChange={(region) =>
              change({ region: REGIONS.find((r) => r === region) ?? null })
            }
          />
          <Select
            label="Sort by"
            className="grow md:grow-0"
            value={filters.sort}
            options={Object.entries(SORTS)}
            onChange={(sort) => change({ sort: sort as Filters['sort'] })}
          />
        </div>
      </search>

      <output className="mb-5 block text-sm text-quiet">
        {found.length === 1 ? '1 result' : `${found.length} results`}
      </output>

      {found.length > 0 ? (
        <CountryGrid countries={found} sort={filters.sort} />
      ) : (
        <div className="py-16">
          <p className="text-xl font-semibold">Nothing matches that search</p>
          <p className="mt-1 text-quiet">
            Check the spelling, or look in every region.
          </p>
          <button
            type="button"
            onClick={() => change(NO_FILTERS)}
            className="mt-5 h-11 cursor-pointer rounded-full bg-ink px-5 font-medium text-page"
          >
            Show all countries
          </button>
        </div>
      )}
    </>
  );
};

interface SelectProps {
  label: string;
  value: string;
  options: string[][];
  onChange: (value: string) => void;
  className?: string;
}

const Select = ({
  label,
  value,
  options,
  onChange,
  className = '',
}: SelectProps) => (
  <label className={`relative ${className}`}>
    <span className="sr-only">{label}</span>
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-11 w-full cursor-pointer appearance-none rounded-full border border-line bg-raised pr-10 pl-4 font-medium"
    >
      {options.map(([option, text]) => (
        <option key={option} value={option}>
          {text}
        </option>
      ))}
    </select>
    <ChevronDown
      aria-hidden
      className="pointer-events-none absolute top-3.5 right-3.5 size-4 text-quiet"
    />
  </label>
);
