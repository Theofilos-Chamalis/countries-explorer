import { ArrowLeft, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Flag } from '@/components/flag';
import { WorldMap } from '@/components/world-map';
import {
  countries,
  type Country,
  findCountry,
  neighboursOf,
  rankOf,
} from '@/lib/countries';
import { formatNumber } from '@/lib/text';

type Props = PageProps<'/countries/[slug]'>;

export const dynamicParams = false;

export const generateStaticParams = (): { slug: string }[] =>
  countries.map(({ slug }) => ({ slug }));

const requireCountry = async ({ params }: Props): Promise<Country> => {
  const { slug } = await params;
  return findCountry(slug) ?? notFound();
};

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const { name, slug, capital } = await requireCountry(props);
  return {
    title: name,
    description: `${name}: ${capital && `capital ${capital}, `}population, area, languages, currency and neighbours.`,
    alternates: { canonical: `/countries/${slug}` },
  };
};

const factsAbout = (country: Country): [string, string][] => {
  const { population, area, languages, currencies, callingCodes } = country;
  const density = area > 0 ? population / area : 0;
  const facts: [string, string][] = [
    ['Capital', country.capital],
    [
      'Population',
      population > 0
        ? `${formatNumber(population)} (no. ${rankOf(country, 'population')})`
        : 'No permanent residents',
    ],
    [
      'Area',
      area > 0
        ? `${formatNumber(area)} km² (no. ${rankOf(country, 'area')})`
        : '',
    ],
    [
      'People per km²',
      density > 0 ? formatNumber(Number(density.toPrecision(3))) : '',
    ],
    [languages.length > 1 ? 'Languages' : 'Language', languages.join(', ')],
    [currencies.length > 1 ? 'Currencies' : 'Currency', currencies.join(', ')],
    ['Calling code', callingCodes.join(' or ')],
    ['Internet domain', country.domain],
    ['United Nations', country.unMember ? 'Member state' : 'Not a member'],
  ];
  return facts.filter(([, value]) => value);
};

const CountryPage = async (props: Props) => {
  const country = await requireCountry(props);
  const { name, officialName, nativeNames, latitude, longitude } = country;
  const neighbours = neighboursOf(country);

  return (
    <article className="pt-2">
      <Link
        href="/"
        className="-mx-2 inline-flex h-11 items-center gap-2 rounded-full px-2 font-medium text-quiet hover:text-ink"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All countries
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="contents lg:block">
          <Flag code={country.code} priority className="w-full rounded-xl" />
          <figure className="order-last lg:mt-10">
            <WorldMap country={country} />
            <figcaption className="mt-3 text-sm text-quiet">
              <a
                href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=5/${latitude}/${longitude}`}
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-ink"
              >
                Open in OpenStreetMap
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            </figcaption>
          </figure>
        </div>
        <div>
          <p className="font-medium text-quiet">
            {country.subregion || country.region}
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            {name}
          </h1>
          {nativeNames.length > 0 && (
            <p className="mt-2 text-lg text-quiet">
              {nativeNames.slice(0, 4).join(', ')}
            </p>
          )}
          {officialName !== name && <p className="mt-4">{officialName}</p>}

          <dl className="mt-6 border-t border-line">
            {factsAbout(country).map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-2.5 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-quiet">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight">Neighbours</h2>
            {neighbours.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {neighbours.map((neighbour) => (
                  <li key={neighbour.code}>
                    <Link
                      href={`/countries/${neighbour.slug}`}
                      className="flex h-11 items-center gap-2.5 rounded-full border border-line bg-raised pr-4 pl-3 font-medium hover:border-quiet"
                    >
                      <Flag code={neighbour.code} className="w-7 rounded-sm" />
                      {neighbour.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-quiet">{name} has no land borders.</p>
            )}
          </section>
        </div>
      </div>
    </article>
  );
};

export default CountryPage;
