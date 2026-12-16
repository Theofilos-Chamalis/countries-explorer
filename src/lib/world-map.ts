import { geoNaturalEarth1, geoPath } from 'd3-geo';
import type { FeatureCollection } from 'geojson';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import atlas from 'world-atlas/countries-110m.json';
import type { Country } from './countries';

export const MAP_WIDTH = 960;
export const MAP_HEIGHT = 468;

const SMALLEST_VISIBLE_SIZE = 14;

const topology = atlas as unknown as Topology<{
  countries: GeometryCollection;
  land: GeometryCollection;
}>;
const world: FeatureCollection = feature(topology, topology.objects.countries);
const land = feature(topology, topology.objects.land);

const projection = geoNaturalEarth1().fitSize([MAP_WIDTH, MAP_HEIGHT], {
  type: 'Sphere',
});
const toPath = geoPath(projection).digits(1);

export const landPath = (): string => toPath(land) ?? '';

export interface MapMarker {
  path: string | null;
  x: number;
  y: number;
  isSmall: boolean;
}

/** The outline of a country, and where to point at it when it is too small to see. */
export const markCountry = ({
  numericCode,
  latitude,
  longitude,
}: Country): MapMarker => {
  const outline = world.features.find(({ id }) => id === numericCode);
  const [x, y] = projection([longitude, latitude]) ?? [0, 0];
  if (!outline) {
    return { path: null, x, y, isSmall: true };
  }
  const [[left, top], [right, bottom]] = toPath.bounds(outline);
  return {
    path: toPath(outline),
    x,
    y,
    isSmall: Math.max(right - left, bottom - top) < SMALLEST_VISIBLE_SIZE,
  };
};
