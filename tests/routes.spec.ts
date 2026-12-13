import { test, expect, Page } from '@playwright/test';

/*
  Every route at a desktop and a phone width: no console errors, no uncaught
  exceptions and no horizontal page scroll. Added with the move from Chakra UI
  to shadcn/ui, where a missing class or a wrong breakpoint shows up exactly
  like this. The viewports are set here, so the test runs once (desktop
  project) instead of once per device project.
*/

const ROUTES = ['/', '/about', '/contact', '/privacy', '/projects', '/publications', '/skillset', '/viewport-check'];
const WIDTHS = [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'phone', width: 390, height: 844 },
];

async function scrollThrough(page: Page) {
    await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise(r => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
        await new Promise(r => setTimeout(r, 300));
    });
}

for (const size of WIDTHS) {
    for (const route of ROUTES) {
        test(`${route} at ${size.name} width: no console errors, no horizontal scroll`, async ({ page }, info) => {
            test.skip(info.project.name !== 'desktop', 'viewports are set by the test itself');
            await page.setViewportSize({ width: size.width, height: size.height });

            const errors: string[] = [];
            page.on('console', m => {
                if (m.type() === 'error') errors.push(m.text());
            });
            page.on('pageerror', e => errors.push(e.message));

            await page.goto(route);
            await scrollThrough(page);

            const { scrollWidth, innerWidth } = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
            }));
            expect(scrollWidth, 'page must not scroll sideways').toBeLessThanOrEqual(innerWidth);
            expect(errors).toEqual([]);
        });
    }
}
