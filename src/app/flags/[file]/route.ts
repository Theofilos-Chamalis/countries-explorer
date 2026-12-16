import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { countries } from '@/lib/countries';

const FLAGS = join(process.cwd(), 'node_modules/flag-icons/flags/4x3');

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = (): { file: string }[] =>
  countries.map(({ code }) => ({ file: `${code.toLowerCase()}.svg` }));

export const GET = async (
  _request: Request,
  { params }: RouteContext<'/flags/[file]'>,
): Promise<Response> => {
  const { file } = await params;
  return new Response(await readFile(join(FLAGS, file), 'utf8'), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
};
