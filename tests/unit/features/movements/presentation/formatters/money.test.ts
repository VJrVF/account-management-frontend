import { describe, expect, it } from 'vitest'
import { formatMoney, parseMoney } from '@/features/movements/presentation/formatters/money'

describe('parseMoney', () => {
  it.each([
    ['250', 25000],
    ['250.5', 25050],
    ['250.50', 25050],
    ['0.29', 29],
    [' 10 ', 1000],
    ['0', 0],
  ])('turns %j soles into %i cents', (text, cents) => {
    expect(parseMoney(text)).toBe(cents)
  })

  it.each(['', 'abc', '-5', '1.234', '1,000', '10.', '.5', '1e3', '99999999999999999'])(
    'answers null for %j, which is not an amount it can turn into cents',
    (text) => {
      expect(parseMoney(text)).toBeNull()
    },
  )
})

describe('formatMoney', () => {
  it('shows whole cents as soles', () => {
    expect(formatMoney(115000, 'PEN')).toBe('S/\u00a01,150.00')
  })
})
