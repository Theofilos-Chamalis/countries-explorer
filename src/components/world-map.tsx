import type { Country } from '@/lib/countries';
import { MAP_HEIGHT, MAP_WIDTH, markCountry } from '@/lib/world-map';

export const WorldMap = ({ country }: { country: Country }) => {
  const { path, x, y, isSmall } = markCountry(country);
  return (
    <svg
      role="img"
      aria-label={`${country.name} on a map of the world`}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className="w-full"
    >
      <image
        href="/land.svg"
        width={MAP_WIDTH}
        height={MAP_HEIGHT}
        className="opacity-45 dark:opacity-35"
      />
      {path && <path d={path} className="fill-pin" />}
      {isSmall && (
        <>
          <circle cx={x} cy={y} r={4} className="fill-pin" />
          <circle
            cx={x}
            cy={y}
            r={16}
            strokeWidth={3}
            className="fill-none stroke-pin"
          />
        </>
      )}
    </svg>
  );
};
