import { expect, test } from '@playwright/test';
import { deleteRedirect, loginToWagtail } from './helpers';

test.describe('Wagtail redirects', () => {
    test('redirects through Next.js using Wagtail redirect_by_path', async ({
        page,
        browser,
        baseURL,
    }) => {
        const oldPath = `/e2e-redirect-${Date.now()}`;
        const destination = new URL('/', baseURL).toString();

        await loginToWagtail(page);
        await page.goto('/wt/cms/redirects/add/');

        await page.locator('input[name="old_path"]').fill(oldPath);
        await page.locator('input[name="redirect_link"]').fill(destination);
        await Promise.all([
            page.waitForURL(/\/wt\/cms\/redirects\/$/),
            page.locator('main button[type="submit"]').click(),
        ]);

        const redirectLink = page
            .locator('a[href*="/wt/cms/redirects/"]', { hasText: oldPath })
            .first();
        const href = await redirectLink.getAttribute('href');
        const idMatch = href?.match(/\/wt\/cms\/redirects\/(\d+)\//);
        const redirectId = idMatch ? Number(idMatch[1]) : null;

        const anonContext = await browser.newContext({ baseURL });
        const anonPage = await anonContext.newPage();
        try {
            const response = await anonPage.goto(`${oldPath}/`);
            expect(response?.status()).toBe(200);
            expect(new URL(anonPage.url()).pathname).toBe('/');
            await expect(anonPage.locator('h1')).toContainText('Home Page');
        } finally {
            await anonContext.close();
            if (redirectId !== null) {
                await deleteRedirect(page, redirectId);
            }
        }
    });
});
