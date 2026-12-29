import { describe, expect, it, vi } from 'vitest'
import { render } from '@/tests/customRender'
import { screen } from '@testing-library/react'
import Event from '../Event'

vi.mock('../events.json', () => ({
    default: [{
        id: 1,
        title: 'Test Event',
        description: '',
        url: 'https://example.com',
        limit: '100',
        accepted: '0',
        waiting: '0',
        eventDate: '2026-11-17T19:00:00+09:00',
        place: 'Online',
        address: '',
    }],
}))

vi.mock('../event-overrides.json', () => ({
    default: { '1': { accepted: '25' } },
}))

describe('Event', () => {
    it('should show the overridden attendee count', async () => {
        render(<Event />)

        expect(await screen.findByText('25 / 100')).toBeVisible()
    })
})
