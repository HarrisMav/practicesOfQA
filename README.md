# Playwright Base Framework

Reusable Playwright + TypeScript starter designed for interview automation tasks -- no AI (as instructed) used and capped at 4 hours. Completed all the way to task 8 and then also 10.

No time for API tests & CLI due to respecting the time cap though saw the swagger they would be straightforward implementation. 

Having to think of the test cases as well as implementing them & playing around the app took about an hour - scaffolding the project and getting linters etc working another 30 mins and the rest is dev time.

The ones that made it in the framework are the ones that I believe cover core flow and are testing the requirements better.

I should have paid less attention to features like login and potentially more on the core checkout though the only missing part is account validation past purchase and trying alternative purchase ways, though the implrementation of those due to parameterisiation should be straightforward.

No time for bug analysis at the moment though on a run the tests on the working site pass and the buggy only 3 pass.

Flakiness on the main site is what took most time, weeded out most by now but I doubt it's perfect faced a few issues around filling up addresses and sometimes choosing a product too fast that would definitely need improvement though the use of expect helped me a lot.

Generally I avoid expects on the test level - though controversial I use them for functional purposes and where possible I keep all functional code in POMs, on that happy to follow consensus. Some of my expects are on a test level where I think I can use them better there.


test-results will always keep videos and screenshots so make sure to use them to get an idea

the fixture strategy could be better had I spent more time planning though right now it only logs on and saves me the initialisation. This fixture is not ideal in big applications though for something small-mid level I believe it is a good pattern (due to mass initialisations).


## Included Fundamentals

- Page Object pattern
- Shared Playwright fixture with `test.extend()` in `tests/fixtures/app.fixture.ts`
- Strict environment variable guard in `utils/env.ts` (no non-null assertions)
- Working ESLint setup for TypeScript tests and framework code

## Quick Start

Clone the project

```bash
npm install
npx playwright install
cp .env.example .env
```
The .env you will need is only this:

```bash
BASE_URL=https://practicesoftwaretesting.com/
```

## Commands

Run the test whichever way you prefer though by default reporting is off, test:bug is how to run the bug hunting mode and that one always comes with a report

```bash
npm test
npm run test
npm run test:ui
npm run test:headed
npm run test:debug
npm run test:bug
npm run test:html
npm run test:report
npm run lint
npm run lint:fix
```

