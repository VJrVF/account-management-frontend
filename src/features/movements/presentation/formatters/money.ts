/** Soles with up to two decimals, after a dot. */
const SOLES = /^\d+(?:\.\d{1,2})?$/

/**
 * Typed soles (`250`, `250.50`) to whole cents, or `null` if the text is not an amount.
 * Parses the text instead of multiplying: `0.29 * 100` is `28.999999999999996`.
 */
export function parseMoney(text: string): number | null {
  const soles = text.trim()
  if (!SOLES.test(soles)) return null
  const [units, decimals = ''] = soles.split('.')
  const cents = Number(units) * 100 + Number(decimals.padEnd(2, '0'))
  return Number.isSafeInteger(cents) ? cents : null
}

/** Whole cents as money: `S/ 1,150.00`. */
export function formatMoney(cents: number, currency: string): string {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency }).format(cents / 100)
}
