import { describe, expect, it } from 'vitest'
import { applyOverrides } from '../applyOverrides'
import EventData from '@/types/EventData'

const mockEvent: EventData = {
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
}

describe('applyOverrides', () => {
    it('should replace only the overridden values', () => {
        const [result] = applyOverrides([mockEvent], { '1': { accepted: '25' } })

        expect(result).toEqual({ ...mockEvent, accepted: '25' })
    })

    it('should leave events without an override unchanged', () => {
        const result = applyOverrides([mockEvent], { '2': { accepted: '25' } })

        expect(result).toEqual([mockEvent])
    })

    it('should allow an override of 0', () => {
        const [result] = applyOverrides(
            [{ ...mockEvent, accepted: '10' }],
            { '1': { accepted: '0' } }
        )

        expect(result.accepted).toBe('0')
    })
})
