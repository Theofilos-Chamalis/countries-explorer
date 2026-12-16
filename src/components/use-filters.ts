import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { type Filters, readFilters, writeFilters } from '@/lib/catalogue';

/**
 * Filters that are also kept in the address bar. The router reports a new
 * address with a delay, so the state is local and typing stays smooth.
 */
export const useFilters = (): [Filters, (filters: Filters) => void] => {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(() => readFilters(searchParams));

  useEffect(() => {
    const address = new URLSearchParams(window.location.search);
    setFilters((current) =>
      writeFilters(current) === address.toString()
        ? current
        : readFilters(address),
    );
  }, [searchParams]);

  const changeFilters = (changed: Filters) => {
    const search = writeFilters(changed);
    setFilters(changed);
    window.history.replaceState(null, '', search ? `/?${search}` : '/');
  };

  return [filters, changeFilters];
};
