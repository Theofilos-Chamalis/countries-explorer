import { landPath, MAP_HEIGHT, MAP_WIDTH } from '@/lib/world-map';

export const dynamic = 'force-static';

export const GET = (): Response =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}"><path fill="#8b95a5" d="${landPath()}"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
