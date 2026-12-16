/** Lower case and without accents, so "aland" finds "Åland Islands". */
export const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replaceAll(/\p{Diacritic}/gu, '')
    .toLowerCase();

export const slugify = (text: string): string =>
  normalize(text)
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');

const integer = new Intl.NumberFormat('en');
const compact = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumSignificantDigits: 3,
});

export const formatNumber = (value: number): string => integer.format(value);

export const formatCompact = (value: number): string => compact.format(value);
