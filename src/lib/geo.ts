import { geoMercator, geoPath } from 'd3-geo'
import type { Feature, MultiPolygon } from 'geojson'
// Natural Earth 1:50m via world-atlas, id 608. Regenerate with `npm run extract-map`.
import philippines from '../data/philippines.json'

// Map math only, computed once at module load. D3 never touches the DOM.
export const WIDTH = 560
export const HEIGHT = 760

const ph = philippines as Feature<MultiPolygon>

const projection = geoMercator().fitExtent([[20, 20], [WIDTH - 20, HEIGHT - 20]], ph)

export const pathD = geoPath(projection)(ph) ?? ''

export function project(lng: number, lat: number): [number, number] {
  return projection([lng, lat])!
}


export type Cluster<T> = { key: string; x: number; y: number; members: T[] }

// Merge the closest pair of groups until none are nearer than `gap` (viewBox units).
// Each group sits at its members' average position. n stays under ~100, so brute force is fine.
export function cluster<T extends { id: string; x: number; y: number }>(points: T[], gap: number): Cluster<T>[] {
  const groups = points.map((p) => ({ x: p.x, y: p.y, members: [p] }))
  for (;;) {
    let best: [number, number] | null = null
    let bestD = gap
    for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++) {
        const d = Math.hypot(groups[i].x - groups[j].x, groups[i].y - groups[j].y)
        if (d < bestD) [best, bestD] = [[i, j], d]
      }
    if (!best) break
    const [a, b] = [groups[best[0]], groups[best[1]]]
    const n = a.members.length + b.members.length
    a.x = (a.x * a.members.length + b.x * b.members.length) / n
    a.y = (a.y * a.members.length + b.y * b.members.length) / n
    a.members.push(...b.members)
    groups.splice(best[1], 1)
  }
  return groups.map((g) => ({ ...g, key: g.members.map((m) => m.id).join('+') }))
}
