import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from '@/tests/customRender'
import { cleanup, screen } from '@testing-library/react'
import JobBoard from '../JobBoard'
import JobData from '@/types/JobListing'

const mockJobs = vi.hoisted((): JobData[] => [])

vi.mock('../jobs.json', () => ({ default: mockJobs }))

const prompt = 'Want to post a job to our community?'
const linkName = 'Contact our team about event sponsorship.'

describe('JobBoard', () => {
    afterEach(() => {
        cleanup()
        mockJobs.length = 0
    })

    it('should show the sponsorship card when there are no jobs', async () => {
        render(<JobBoard />)

        expect(await screen.findByText('✨ Job Board ✨')).toBeVisible()
        expect(screen.getByText(prompt)).toBeVisible()

        const link = screen.getByRole('link', { name: linkName })
        expect(link).toHaveAttribute('href', 'https://forms.gle/G412LwzsrqY9ZrxS6')
        expect(link).toHaveAttribute('target', '_blank')
        expect(screen.queryByTestId('job-card')).not.toBeInTheDocument()
    })

    it('should show job cards when there are jobs', async () => {
        mockJobs.push({
            title: 'Frontend Engineer',
            company: 'Example Co',
            location: 'Tokyo, Shinjuku',
            salary: '600,000 - 12,000,000',
            tags: ['TypeScript', 'JavaScript', 'Frontend'],
            logoUrl: 'https://via.placeholder.com/150',
            publicationDate: '2026/12/01',
            jobPostingUrl: 'https://example.com',
        })

        render(<JobBoard />)

        expect(await screen.findAllByTestId('job-card')).toHaveLength(1)
        expect(screen.queryByText(prompt)).not.toBeInTheDocument()
        expect(screen.queryByRole('link', { name: linkName })).not.toBeInTheDocument()
    })
})
