import EventData from '@/types/EventData'

export type EventOverride = Partial<Pick<EventData, 'accepted' | 'limit' | 'waiting'>>

export const applyOverrides = (
    events: EventData[],
    overrides: Record<string, EventOverride>
): EventData[] => events.map((event) => ({ ...event, ...overrides[event.id] }))
