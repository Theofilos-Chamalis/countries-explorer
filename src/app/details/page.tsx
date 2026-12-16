import { notFound, permanentRedirect } from 'next/navigation';
import { findCountry } from '@/lib/countries';
import { slugify } from '@/lib/text';

/** Keeps the links of the first version working, such as /details?countryName=Greece. */
const DetailsPage = async ({ searchParams }: PageProps<'/details'>) => {
  const { countryName } = await searchParams;
  const country =
    typeof countryName === 'string' && findCountry(slugify(countryName));
  if (!country) {
    notFound();
  }
  permanentRedirect(`/countries/${country.slug}`);
};

export default DetailsPage;
