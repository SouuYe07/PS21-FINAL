import { formatPetsa } from '../lib/months.ts'
import { sources } from '../lib/sources.ts'
import type { Victim } from '../lib/victims.ts'
import Citation from './Citation.tsx'
import Ref from './Ref.tsx'

export default function StoryCard({ victim }: { victim: Victim | null }) {
  if (!victim) {
    return (
      <article className="rule-heavy pt-6">
        <p className="max-w-[56ch] text-[19px] leading-[1.6] text-muted">
          Pindutin ang isang parisukat sa mapa upang makilala ang tao.
        </p>
      </article>
    )
  }

  const { pangalan, edad, hanapbuhay, petsa, lugar, talambuhay, sanggunian } = victim
  const place = [lugar.bayan, lugar.lalawigan].filter(Boolean).join(', ')

  return (
    // Keyed by id upstream, so each new person crossfades in
    <article className="rule-heavy pt-6 motion-safe:animate-swap">
      <h2 className="display text-[clamp(48px,5.5vw,76px)] leading-[0.95]">{pangalan}</h2>
      <p className="mt-4 text-xl font-semibold leading-[1.3]">
        {edad ?? '[edad]'} taong gulang · {hanapbuhay}
      </p>
      <p className="mt-1 text-base leading-normal text-muted">
        {formatPetsa(petsa)} · {place}
        {lugar.tinatayang_lokasyon && <> · tinatayang lokasyon sa mapa</>}
      </p>
      <p className="mt-6 max-w-[56ch] text-[19px] leading-[1.6]">{talambuhay}</p>

      {sanggunian.length > 0 && (
        <div className="rule-thin mt-8 pt-3 text-sm leading-normal text-muted">
          <h3 className="sr-only">Sanggunian</h3>
          <ul className="flex flex-col gap-1">
            {sanggunian.map((id) => {
              const source = sources.get(id)
              return (
                <li key={id} className="flex gap-2">
                  <Ref id={id} />
                  <span>{source ? <Citation source={source} /> : `[nawawalang sanggunian: ${id}]`}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </article>
  )
}
