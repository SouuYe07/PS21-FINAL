import { useEffect, useMemo, useRef, useState } from 'react'
import { HEIGHT, WIDTH, cluster, pathD } from '../lib/geo.ts'
import { monthLabel } from '../lib/months.ts'
import type { MappedVictim } from '../lib/victims.ts'

type Props = {
  markers: MappedVictim[]
  selectedIds: string[] // the open person, or everyone in the open group
  onSelect: (id: string) => void
  onSelectGroup: (ids: string[]) => void
}

const SELECTED_RING = '0 0 0 3px var(--color-ink), 0 0 0 5px var(--color-paper)'
const HIT = 28 // px, per §7.2

export default function PhilippinesMap({ markers, selectedIds, onSelect, onSelectGroup }: Props) {
  // Cluster in screen pixels, not map units, so hit areas never overlap at any width
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(WIDTH)
  useEffect(() => {
    const el = box.current!
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const groups = useMemo(() => cluster(markers, (HIT * WIDTH) / width), [markers, width])

  return (
    <figure className="w-full max-w-[560px]">
      <div ref={box} className="relative aspect-[560/760] w-full">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label="Mapa ng Pilipinas"
          className="absolute inset-0 h-full w-full"
        >
          <path d={pathD} className="fill-ink" />
        </svg>

        {groups.map(({ key, x, y, members }) => {
          const single = members.length === 1
          const selected = members.some((m) => selectedIds.includes(m.id))
          const label = single
            ? `${members[0].pangalan}, ${monthLabel(members[0].month).toLowerCase()}`
            : `${members.length} na tao: ${members.map((m) => m.pangalan).join(', ')}`
          return (
            // 28×28 hit area; the visible square sits in the middle
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-pressed={selected}
              onClick={() => (single ? onSelect(members[0].id) : onSelectGroup(members.map((m) => m.id)))}
              className={`absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center focus-visible:outline-paper motion-safe:animate-mark ${selected ? 'z-[1]' : ''}`}
              style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
            >
              {single ? (
                <span
                  className={`block bg-paper ${selected ? 'size-4' : 'size-2.5'}`}
                  style={selected ? { boxShadow: SELECTED_RING } : undefined}
                />
              ) : (
                // Several people: one square, with how many
                <span
                  aria-hidden="true"
                  className="display flex h-5 min-w-5 items-center justify-center bg-paper px-0.5 text-[14px] leading-none text-ink"
                  style={selected ? { boxShadow: SELECTED_RING } : undefined}
                >
                  {members.length}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <figcaption className="mt-3 text-[13px] leading-normal text-muted">
        Bawat parisukat ay isang tao. Ang may bilang ay ilang tao sa iisang lugar.
      </figcaption>
    </figure>
  )
}
