import data from '../data/sources.json'
import { published } from './victims.ts'

export type Group = 'bilang' | 'biktima' | 'babasahin'

export type Source = {
  id: string
  group: Group
  author?: string
  date?: string
  title?: string
  publisher?: string
  note?: string // plain text after the title, e.g. what figure the source gives
  url: string | null
  verify?: string // shown as [beripikahin: ...]
}

const all = data as Source[]
export const sources = new Map(all.map((s) => [s.id, s]))

const byGroup = (g: Group) => all.filter((s) => s.group === g)

// Victim sources, only those cited by a published entry, in first-cited order
const victimSourceIds = [...new Set(published.flatMap((v) => v.sanggunian))]

// [n] follows the order the Sanggunian page lists them, so there are no gaps:
// the numbers (1–7, cited on Datos), then victims, then further reading.
const ordered = [
  ...byGroup('bilang'),
  ...victimSourceIds.map((id) => sources.get(id)).filter((s): s is Source => !!s),
  ...byGroup('babasahin'),
]
const numbers = new Map(ordered.map((s, i) => [s.id, i + 1]))

export function refNumber(id: string): number | undefined {
  return numbers.get(id)
}

export const bilangSources = byGroup('bilang')
export const babasahinSources = byGroup('babasahin')
