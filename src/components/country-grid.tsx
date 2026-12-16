import Link from 'next/link';
import type { CountrySummary, Sort } from '@/lib/catalogue';
import { formatCompact } from '@/lib/text';
import { Flag } from './flag';

const describe = (country: CountrySummary, sort: Sort): string => {
  const { capital, population, area } = country;
  if (sort === 'area') {
    return area > 0 ? `${formatCompact(area)} km²` : 'Area unknown';
  }
  const people = population > 0 ? formatCompact(population) : 'Uninhabited';
  return sort === 'population' || !capital ? people : `${capital}, ${people}`;
};

interface CountryCardProps {
  country: CountrySummary;
  sort: Sort;
}

const CountryCard = ({ country, sort }: CountryCardProps) => (
  <li className="[contain-intrinsic-size:auto_14rem] [content-visibility:auto]">
    <Link
      href={`/countries/${country.slug}`}
      prefetch={false}
      className="group block rounded-lg pb-1"
    >
      <Flag
        code={country.code}
        className="w-full rounded-lg transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none"
      />
      <h2 className="mt-3 leading-snug font-semibold text-balance underline-offset-4 group-hover:underline">
        {country.name}
      </h2>
      <p className="mt-0.5 text-sm text-quiet">{describe(country, sort)}</p>
    </Link>
  </li>
);

interface CountryGridProps {
  countries: CountrySummary[];
  sort: Sort;
}

export const CountryGrid = ({ countries, sort }: CountryGridProps) => (
  <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
    {countries.map((country) => (
      <CountryCard key={country.code} country={country} sort={sort} />
    ))}
  </ul>
);
