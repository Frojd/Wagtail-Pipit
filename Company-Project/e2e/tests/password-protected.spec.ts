import { expect, test } from '@playwright/test';
import {
    createDraftArticle,
    deletePage,
    loginToWagtail,
    publishPageFromEditView,
    setPagePassword,
} from './helpers';

test.describe('Password-protected pages', () => {
    test('rejects an invalid password and unlocks with the valid password via CSRF + session', async ({
        page,
        browser,
        baseURL,
    }) => {
        const title = `Secret E2E Article ${Date.now()}`;
        const secret = 'pipit-e2e-secret';

        await loginToWagtail(page);
        const { pageId, slug } = await createDraftArticle(page, title);
        const anonContext = await browser.newContext({ baseURL });
        const anonPage = await anonContext.newPage();

        try {
            await publishPageFromEditView(page);
            await setPagePassword(page, pageId, secret);

            const response = await anonPage.goto(`/${slug}/`);
            expect(response?.status()).toBe(200);
            await expect(anonPage.locator('h1')).toContainText(
                'Password is required'
            );

            // Wrong password shows validation error
            await anonPage.locator('input[name="password"]').fill('wrong-pass');
            await anonPage.getByRole('button', { name: 'Continue' }).click();
            await expect(anonPage.getByText('Invalid password')).toBeVisible();

            // Correct password sets session cookie and unlocks page
            await anonPage.locator('input[name="password"]').fill(secret);
            await anonPage.getByRole('button', { name: 'Continue' }).click();
            await expect(anonPage.locator('h1')).toContainText(title);
        } finally {
            await anonContext.close();
            await deletePage(page, pageId);
        }
    });
});
