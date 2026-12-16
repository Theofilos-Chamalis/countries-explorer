import Link from 'next/link';

const NotFoundPage = () => (
  <div className="py-20">
    <h1 className="text-4xl font-extrabold tracking-tight">
      This place is not on the map
    </h1>
    <p className="mt-3 text-quiet">The page does not exist, or it has moved.</p>
    <Link
      href="/"
      className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-medium text-page"
    >
      See all countries
    </Link>
  </div>
);

export default NotFoundPage;
