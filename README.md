# Countries Explorer

Flags, capitals, population, currencies and neighbours of 250 countries and territories. Search by name, local name, capital or code, filter by region, and sort by population or area.

**[countries-explorer.vercel.app](https://countries-explorer.vercel.app)**

![The list of countries with their flags](docs/home.webp)

![The page of Greece, with facts, a world map and its neighbours](docs/country.webp)

## How it works

Every page is built ahead of time with [Next.js](https://nextjs.org), so there is no API to wait for or to go offline. The data comes from packages:

| Data                                        | Source                                                          | Licence       |
| ------------------------------------------- | --------------------------------------------------------------- | ------------- |
| Names, capitals, currencies, borders, areas | [mledoze/countries](https://github.com/mledoze/countries)       | ODbL 1.0      |
| Population                                  | [Unicode CLDR](https://cldr.unicode.org)                        | Unicode v3    |
| Flags                                       | [flag-icons](https://github.com/lipis/flag-icons)               | MIT           |
| Map                                         | [Natural Earth](https://www.naturalearthdata.com) (world-atlas) | Public domain |

To refresh it, update the packages and deploy. The search, region and order are kept in the address, so a filtered list can be shared or bookmarked.

## Run it locally

Needs Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Checks

```bash
npm run lint
npm run typecheck
npm test                         # search, filters and country data
npx playwright install chromium  # once
npm run test:e2e                 # the built site in a browser, with accessibility checks
```

## Licence

The code is under the [MIT licence](LICENSE). The data, flags and map keep the licences in the table above.
