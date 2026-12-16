import { Suspense } from 'react';
import { Explorer, ExplorerView } from '@/components/explorer';
import { summaries } from '@/lib/countries';

const HomePage = () => (
  <>
    <h1 className="pt-8 pb-5 text-4xl font-extrabold tracking-tight text-balance sm:pt-12 sm:text-6xl">
      {summaries.length} countries and territories
    </h1>
    <Suspense fallback={<ExplorerView countries={summaries} />}>
      <Explorer countries={summaries} />
    </Suspense>
  </>
);

export default HomePage;
