import { useEffect, useState } from 'react'
import PhilippinesMap from '../components/PhilippinesMap.tsx'
import PlaceList from '../components/PlaceList.tsx'
import StoryCard from '../components/StoryCard.tsx'
import Timeline from '../components/Timeline.tsx'
import { MAX_MONTH, monthLabel } from '../lib/months.ts'
import { mapped } from '../lib/victims.ts'

const STEP_MS = 140

export default function Mapa() {
  const [cur, setCur] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [groupIds, setGroupIds] = useState<string[] | null>(null) // open clustered square
  const [playing, setPlaying] = useState(false)

  const visible = mapped.filter((v) => v.month <= cur)
  // Moving the slider back past someone drops them from the card or list
  const selected = visible.find((v) => v.id === selectedId) ?? null
  const group = groupIds ? visible.filter((v) => groupIds.includes(v.id)) : []

  function selectPerson(id: string) {
    setSelectedId(id)
    setGroupIds(null)
  }

  function selectGroup(ids: string[]) {
    setGroupIds(ids)
    setSelectedId(null)
  }

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setCur((c) => Math.min(c + 1, MAX_MONTH)), STEP_MS)
    return () => clearInterval(t)
  }, [playing])

  // Stop at Feb 1986
  useEffect(() => {
    if (playing && cur >= MAX_MONTH) setPlaying(false)
  }, [playing, cur])

  function togglePlay() {
    if (playing) return setPlaying(false)
    if (cur >= MAX_MONTH) setCur(0)
    setPlaying(true)
  }

  function scrub(month: number) {
    setPlaying(false)
    setCur(month)
  }

  return (
    <section className="wrap py-12 md:py-16">
      <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
        <PhilippinesMap
          markers={visible}
          selectedIds={selected ? [selected.id] : group.map((v) => v.id)}
          onSelect={selectPerson}
          onSelectGroup={selectGroup}
        />

        <div className="min-w-[min(100%,360px)] flex-1">
          <p className="text-sm font-bold uppercase leading-none tracking-[0.06em] text-muted">
            Ipinapakita hanggang
          </p>
          {/* Announcing every 140ms during play would flood screen readers */}
          <h1
            aria-live={playing ? 'off' : 'polite'}
            className="display mt-3 text-[clamp(72px,9vw,128px)]"
          >
            {monthLabel(cur)}
          </h1>
          <p className="mt-4 text-lg leading-normal">
            {visible.length} na marka sa mapa hanggang sa buwang ito
          </p>

          <div className="mt-10">
            {/* Picked from a group: offer the way back to the list */}
            {selected && group.length > 1 && (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="mb-4 min-h-11 text-[15px] font-bold underline underline-offset-4"
              >
                Bumalik sa {group.length} na tao sa lugar na ito
              </button>
            )}
            {!selected && group.length > 0 ? (
              <PlaceList people={group} onSelect={setSelectedId} />
            ) : (
              <StoryCard key={selected?.id ?? 'wala'} victim={selected} />
            )}
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Timeline value={cur} onChange={scrub} playing={playing} onTogglePlay={togglePlay} />
      </div>
    </section>
  )
}
