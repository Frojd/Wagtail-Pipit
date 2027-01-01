import { expect, test } from '@playwright/test';
import {
    createDraftArticle,
    deletePage,
    loginToWagtail,
    publishPageFromEditView,
} from './helpers';

test.describe('Wagtail CMS, headless preview, and publishing', () => {
    test('creates a draft article, previews it in Next.js draft mode, and publishes it', async ({
        page,
        browser,
        baseURL,
    }) => {
        const title = `E2E Article ${Date.now()}`;

        await loginToWagtail(page);

        const { pageId, slug } = await createDraftArticle(page, title);
        const anonContext = await browser.newContext({ baseURL });
        const anonPage = await anonContext.newPage();

        try {
            // Verify headless draft preview flow (/wt/cms/.../view_draft/ -> /api/draft/ -> /_draft)
            await page.goto(`/wt/cms/pages/${pageId}/view_draft/`);
            await expect(page).toHaveURL(/\/_draft/);
            await expect(page.locator('h1')).toContainText(title);

            // Draft must not be publicly visible before publishing
            const beforePublish = await anonPage.goto(`/${slug}/`);
            expect(beforePublish?.status()).toBe(404);

            // Publish the article in Wagtail
            await page.goto(`/wt/cms/pages/${pageId}/edit/`);
            await publishPageFromEditView(page);

            // Published article is now rendered by Next.js SSR
            const afterPublish = await anonPage.goto(`/${slug}/`);
            expect(afterPublish?.status()).toBe(200);
            await expect(anonPage.locator('h1')).toContainText(title);
        } finally {
            await anonContext.close();
            await deletePage(page, pageId);
        }
    });
});
