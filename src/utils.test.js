import { describe, expect, it } from 'vitest'
import { formatHours, getDaysRemaining, isValidDeadline, toDateInputValue } from './utils'

describe('formatHours', () => {
  it('formats minute-only, whole-hour, and mixed durations', () => {
    expect(formatHours(0.5)).toBe('30 minutes')
    expect(formatHours(1)).toBe('1 hour')
    expect(formatHours(2.5)).toBe('2h 30m')
  })
})

describe('getDaysRemaining', () => {
  it('counts today as one available day', () => {
    expect(getDaysRemaining(toDateInputValue(new Date()))).toBe(1)
  })

  it('returns zero for missing, invalid, and past deadlines', () => {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    expect(getDaysRemaining('')).toBe(0)
    expect(getDaysRemaining('not-a-date')).toBe(0)
    expect(getDaysRemaining(toDateInputValue(yesterday))).toBe(0)
  })

  it('identifies missing and invalid deadline values', () => {
    expect(isValidDeadline('')).toBe(false)
    expect(isValidDeadline('not-a-date')).toBe(false)
    expect(isValidDeadline(toDateInputValue(new Date()))).toBe(true)
  })
})
