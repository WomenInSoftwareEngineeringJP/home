import { test, expect, Locator } from '@playwright/test'
import type JobListing from '../src/types/JobListing'
import jobData from '../src/routes/JobBoard/jobs.json' with { type: 'json' }

const jobs: JobListing[] = jobData

async function verifyEmptyState(jobsContainer: Locator, prompt: string, linkText: string) {
    const card = jobsContainer.getByTestId('job-empty-card')
    await expect(card).toContainText(prompt)

    const link = card.getByRole('link', { name: linkText })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', 'https://forms.gle/G412LwzsrqY9ZrxS6')
    await expect(link).toHaveAttribute('target', '_blank')

    await expect(jobsContainer.getByTestId('job-card')).toHaveCount(0)
}

test.describe('when there are no jobs', () => {
    test.skip(jobs.length > 0, 'jobs.json has listings')

    test('shows the empty job board in English', async ({ page }) => {
        await page.goto('/#/jobs')

        const jobsContainer = page.getByLabel('job-board-container')
        await expect(jobsContainer.getByRole('heading', { name: '✨ Job Board ✨' })).toBeVisible()

        await verifyEmptyState(
            jobsContainer,
            'Want to post a job to our community?',
            'Contact our team about event sponsorship.'
        )
    })

    test('shows the empty job board in Japanese', async ({ page, viewport }) => {
        await page.goto('/#/jobs')

        // switch locale to Japanese
        await page.getByLabel('drawer-toggle-button').click()
        await page.getByLabel('drawer').getByText('日本語').click()

        const jobsContainer = page.getByLabel('job-board-container')

        // close the sidebar
        if (viewport && viewport.width < 600) {
            await page.getByLabel('close-button').click()
        } else {
            await jobsContainer.click({ force: true })
        }

        await expect(jobsContainer.getByRole('heading', { name: '✨ 求人情報 ✨' })).toBeVisible()

        await verifyEmptyState(
            jobsContainer,
            'コミュニティに求人を掲載しませんか？',
            'イベントスポンサーシップについて、チームまでお問い合わせください。'
        )
    })
})

test.describe('when there are jobs', () => {
    test.skip(jobs.length === 0, 'jobs.json is empty')

    test('shows a card for each job', async ({ page }) => {
        await page.goto('/#/jobs')

        const jobsContainer = page.getByLabel('job-board-container')
        const cards = jobsContainer.getByTestId('job-card')

        await expect(cards).toHaveCount(jobs.length)
        await expect(cards).toContainText(jobs.map((job) => job.title))
        await expect(jobsContainer.getByTestId('job-empty-card')).toHaveCount(0)
    })
})
