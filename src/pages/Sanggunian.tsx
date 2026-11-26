import type { ReactNode } from 'react'
import Citation from '../components/Citation.tsx'
import { babasahinSources, bilangSources, refNumber, sources, type Source } from '../lib/sources.ts'
import { published } from '../lib/victims.ts'

type Entry = { source: Source; anchor: boolean }

// A source can be cited by several victims; only its first listing on the page carries the #id anchor.
const seen = new Set<string>()
const entries = (list: Source[]): Entry[] =>
  list.map((source) => {
    const anchor = !seen.has(source.id)
    seen.add(source.id)
    return { source, anchor }
  })

const BILANG = entries(bilangSources)
const BIKTIMA = published.map((v) => ({
  victim: v,
  items: entries(v.sanggunian.map((id) => sources.get(id)).filter((s): s is Source => !!s)),
}))
const BABASAHIN = entries(babasahinSources)

function SourceList({ items }: { items: Entry[] }) {
  return (
    <ol>
      {items.map(({ source: s, anchor }) => (
        <li
          key={s.id}
          id={anchor ? s.id : undefined}
          className="flex scroll-mt-8 gap-2 border-b border-ink py-3 text-base leading-normal first:pt-0 last:border-b-0"
        >
          <span className="min-w-8 shrink-0 font-bold">[{refNumber(s.id)}]</span>
          <span className="min-w-0">
            <Citation source={s} />
          </span>
        </li>
      ))}
    </ol>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rule-heavy grid gap-x-12 gap-y-6 pb-16 pt-6 md:grid-cols-3">
      <h2 className="text-[28px] font-extrabold leading-[1.2]">{title}</h2>
      <div className="md:col-span-2">{children}</div>
    </section>
  )
}

export default function Sanggunian() {
  return (
    <div className="wrap pb-12 pt-12 md:pt-16">
      <div className="grid gap-x-12 gap-y-6 pb-16 md:grid-cols-2 md:items-end">
        <h1 className="display text-[clamp(64px,8vw,112px)]">Sanggunian</h1>
        <p className="max-w-[52ch] text-[19px] leading-[1.6]">
          Lahat ng pinagkunan ng babasahing ito, nakaayos ayon sa bahagi ng site. Ang may markang [beripikahin] ay
          kailangan pang suriin bago ilathala.
        </p>
      </div>

      <Section title="Mga bilang">
        <SourceList items={BILANG} />
      </Section>

      <Section title="Mga biktima">
        <div className="flex flex-col gap-10">
          {BIKTIMA.map(({ victim: v, items }) => (
            <div key={v.id}>
              <h3 className="display mb-4 text-[clamp(32px,3.5vw,44px)] leading-[0.95]">{v.pangalan}</h3>
              <SourceList items={items} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iba pang babasahin">
        <SourceList items={BABASAHIN} />
      </Section>

      <Section title="Kredito">
        <ul className="text-base leading-normal">
          <li className="border-b border-ink py-3 pt-0">
            <strong className="font-bold">Datos ng mapa:</strong> Natural Earth (public domain), sa pamamagitan ng
            world-atlas.
          </li>
          <li className="py-3">
            <strong className="font-bold">Tipo:</strong> Archivo, SIL Open Font License.
          </li>
        </ul>
      </Section>
    </div>
  )
}
