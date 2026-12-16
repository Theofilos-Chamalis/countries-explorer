import Image from 'next/image';

interface FlagProps {
  code: string;
  className?: string;
  priority?: boolean;
}

/** Decorative: the country name is always next to it. */
export const Flag = ({ code, className = '', priority = false }: FlagProps) => (
  <Image
    unoptimized
    src={`/flags/${code.toLowerCase()}.svg`}
    alt=""
    width={640}
    height={480}
    preload={priority}
    className={`aspect-4/3 bg-line object-cover ring-1 ring-ink/10 ${className}`}
  />
);
