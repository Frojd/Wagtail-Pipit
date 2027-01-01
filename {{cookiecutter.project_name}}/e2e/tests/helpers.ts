import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';

export const ADMIN_USERNAME = process.env.E2E_ADMIN_USER || 'admin';
export const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD || 'admin';

export async function loginToWagtail(page: Page): Promise<void> {
    await page.goto('/wt/cms/login/');
    await page.locator('input[name="username"]').fill(ADMIN_USERNAME);
    await page.locator('input[name="password"]').fill(ADMIN_PASSWORD);
    await Promise.all([
        page.waitForURL(/\/wt\/cms\/$/),
        page.locator('button[type="submit"]').click(),
    ]);
}

export async function getHomePageId(page: Page): Promise<number> {
    const response = await page.request.get('/wt/cms/api/explorer/1/');
    expect(response.ok()).toBeTruthy();
    const data = (await response.json()) as {
        children: { items: { id: number; meta?: { type?: string } }[] };
    };
    const homePage = data.children.items.find(
        (item) => item.meta?.type === 'main.HomePage'
    );
    expect(homePage).toBeDefined();
    return homePage!.id;
}

export async function createDraftArticle(
    page: Page,
    title: string
): Promise<{ pageId: number; slug: string }> {
    const homeId = await getHomePageId(page);
    await page.goto(`/wt/cms/pages/add/main/articlepage/${homeId}/`);
    const titleInput = page.locator('input[name="title"]');
    await titleInput.fill(title);
    await titleInput.blur();
    await expect(page.locator('input[name="slug"]')).not.toHaveValue('');

    await Promise.all([
        page.waitForURL(/\/wt\/cms\/pages\/\d+\/edit\//),
        page.locator('footer button.action-save').click(),
    ]);

    const match = page.url().match(/\/wt\/cms\/pages\/(\d+)\/edit\//);
    expect(match).not.toBeNull();
    const pageId = Number(match![1]);

    const slug = await page.locator('input[name="slug"]').inputValue();
    expect(slug).toBeTruthy();

    return { pageId, slug };
}

export async function publishPageFromEditView(page: Page): Promise<void> {
    const publishButton = page.locator('button[name="action-publish"]');
    if (!(await publishButton.isVisible())) {
        await page
            .locator('footer [data-w-dropdown-target="toggle"]')
            .first()
            .click();
    }
    await expect(publishButton).toBeVisible();
    await Promise.all([
        page.waitForURL(/\/wt\/cms\/pages\/\d+\/$/),
        publishButton.click(),
    ]);
}

async function getCsrfHeaders(
    page: Page,
    refererPath: string
): Promise<Record<string, string>> {
    const cookies = await page.context().cookies();
    const csrfCookie = cookies.find((c) => c.name === 'csrftoken');
    expect(csrfCookie).toBeDefined();

    const origin = new URL(page.url()).origin;
    return {
        'X-CSRFToken': csrfCookie!.value,
        Referer: `${origin}${refererPath}`,
    };
}

export async function setPagePassword(
    page: Page,
    pageId: number,
    password: string
): Promise<void> {
    const headers = await getCsrfHeaders(page, `/wt/cms/pages/${pageId}/edit/`);
    const response = await page.request.post(
        `/wt/cms/pages/${pageId}/privacy/`,
        {
            headers,
            form: {
                restriction_type: 'password',
                password,
            },
        }
    );
    expect(response.ok()).toBeTruthy();
}

export async function deletePage(page: Page, pageId: number): Promise<void> {
    const headers = await getCsrfHeaders(
        page,
        `/wt/cms/pages/${pageId}/delete/`
    );
    const response = await page.request.post(
        `/wt/cms/pages/${pageId}/delete/`,
        { headers }
    );
    expect(response.ok()).toBeTruthy();
}

export async function deleteRedirect(
    page: Page,
    redirectId: number
): Promise<void> {
    const headers = await getCsrfHeaders(
        page,
        `/wt/cms/redirects/${redirectId}/delete/`
    );
    const response = await page.request.post(
        `/wt/cms/redirects/${redirectId}/delete/`,
        { headers }
    );
    expect(response.ok()).toBeTruthy();
}
