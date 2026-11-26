// Pulls the Philippines (id 608) out of world-atlas so the app doesn't ship the whole world.
// Run once, or after upgrading world-atlas: node scripts/extract-philippines.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'

const world = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url)))
const geom = world.objects.countries.geometries.find((g) => g.id === '608')
writeFileSync(new URL('../src/data/philippines.json', import.meta.url), JSON.stringify(feature(world, geom)))
