import data from '../data/victims.json'
import { project } from './geo.ts'
import { monthIndex, type Petsa } from './months.ts'

export type Uri = 'pinatay' | 'nawala' | 'pinahirapan' | 'ikinulong'

export type Victim = {
  id: string
  pangalan: string
  edad: number | null
  hanapbuhay: string
  uri: Uri[]
  petsa: Petsa
  lugar: {
    lalawigan: string
    bayan: string
    lat: number | null
    lng: number | null
    tinatayang_lokasyon?: boolean // marker is near, not exactly at, the place
  }
  talambuhay: string
  sanggunian: string[]
  beripikado: boolean
  tala?: string | null // editor's note, never shown on the site
}

export type MappedVictim = Victim & { month: number; x: number; y: number }

export const victims = data as Victim[]
// Only beripikado entries go live. `npm run dev` shows everything so unverified entries can be checked in place.
export const published = import.meta.env.DEV ? victims : victims.filter((v) => v.beripikado)

// Only published entries with coordinates get a marker; ordered by date so tab order follows time.
export const mapped: MappedVictim[] = published
  .filter((v) => v.lugar.lat != null && v.lugar.lng != null)
  .map((v) => {
    const [x, y] = project(v.lugar.lng!, v.lugar.lat!)
    return { ...v, month: monthIndex(v.petsa), x, y }
  })
  .sort((a, b) => a.month - b.month)
