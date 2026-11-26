import { formatPetsa } from '../lib/months.ts'
import type { MappedVictim } from '../lib/victims.ts'

// Everyone under one clustered square. Names first, as large as the list allows.
export default function PlaceList({ people, onSelect }: { people: MappedVictim[]; onSelect: (id: string) => void }) {
  return (
    <section className="rule-heavy pt-6 motion-safe:animate-swap">
      <h2 className="text-sm font-bold uppercase leading-none tracking-[0.06em] text-muted">
        {people.length} na tao sa lugar na ito
      </h2>
      <ul className="mt-4">
        {[...people].sort((a, b) => a.month - b.month).map((v) => (
          <li key={v.id} className="border-b border-ink last:border-b-0">
            <button type="button" onClick={() => onSelect(v.id)} className="block w-full py-3 text-left">
              <span className="display block text-[clamp(32px,3.5vw,44px)] leading-[0.95]">{v.pangalan}</span>
              <span className="mt-1 block text-[15px] leading-normal text-muted">
                {formatPetsa(v.petsa)} · {v.lugar.bayan}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
