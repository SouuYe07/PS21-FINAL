// Timeline runs Sept 1972 (0) to Feb 1986 (161), one step per month.
export const MAX_MONTH = 161

export const MONTHS = [
  'ENERO', 'PEBRERO', 'MARSO', 'ABRIL', 'MAYO', 'HUNYO',
  'HULYO', 'AGOSTO', 'SETYEMBRE', 'OKTUBRE', 'NOBYEMBRE', 'DISYEMBRE',
]

export type Petsa = { taon: number; buwan: number | null; araw: number | null }

// Partial dates: year-only lands on January (or Sept for 1972, via the clamp).
export function monthIndex({ taon, buwan }: Petsa): number {
  const i = (taon - 1972) * 12 + (buwan ?? 1) - 1 - 8
  return Math.min(MAX_MONTH, Math.max(0, i))
}

// 0 -> "SETYEMBRE 1972"
export function monthLabel(i: number): string {
  const n = i + 8
  return `${MONTHS[n % 12]} ${1972 + Math.floor(n / 12)}`
}

const sentence = (s: string) => s[0] + s.slice(1).toLowerCase()

// Card date: show only what is known. "1973", "Abril 1973", "12 Abril 1973"
export function formatPetsa({ taon, buwan, araw }: Petsa): string {
  if (buwan == null) return String(taon)
  const m = `${sentence(MONTHS[buwan - 1])} ${taon}`
  return araw == null ? m : `${araw} ${m}`
}
