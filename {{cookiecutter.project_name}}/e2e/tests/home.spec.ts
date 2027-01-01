import { expect, test } from '@playwright/test';

test.describe('Public frontend and backend endpoints', () => {
    test('renders the home page via Next.js SSR without errors', async ({
        page,
    }) => {
        const consoleErrors: string[] = [];
        const pageErrors: Error[] = [];

        page.on('console', (msg) => {
            if (msg.type() === 'error') {
                consoleErrors.push(msg.text());
            }
        });
        page.on('pageerror', (err) => pageErrors.push(err));

        const response = await page.goto('/');
        expect(response?.status()).toBe(200);

        await expect(page.locator('h1')).toContainText('Home Page');
        expect(await page.title()).toBeTruthy();
        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
    });

    test('returns 404 for unknown routes', async ({ page }) => {
        const response = await page.goto('/this-route-does-not-exist/');
        expect(response?.status()).toBe(404);
    });

    test('serves Django health check and sitemap through nginx', async ({
        request,
    }) => {
        const health = await request.get('/wt/health-check/');
        expect(health.status()).toBe(200);
        expect(await health.json()).toEqual({ status: 'Its alive' });

        const sitemap = await request.get('/wt/sitemap.xml');
        expect(sitemap.status()).toBe(200);
        expect(await sitemap.text()).toContain('<urlset');
    });
});
