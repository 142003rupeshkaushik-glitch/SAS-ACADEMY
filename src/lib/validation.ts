/** Accepts Indian mobile numbers: 10 digits starting 6–9, optionally prefixed with +91, 91 or 0. */
export function normaliseIndianMobile(input: string): string | null {
  const digits = input.replace(/[\s\-().]/g, '')
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/)
  return m ? m[1] : null
}
