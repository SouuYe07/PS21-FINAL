import Button from '../components/Button.tsx'
import { published } from '../lib/victims.ts'

const STEPS = [
  {
    n: '01',
    title: 'Galawin ang panahon.',
    body: 'Mula sa Proklamasyon Blg. 1081 hanggang EDSA. Lilitaw ang mga marka habang umuusad ang mga buwan.',
  },
  {
    n: '02',
    title: 'Pindutin ang marka.',
    body: 'Bawat marka ay isang tao: ang kaniyang pangalan, edad, hanapbuhay, at ang nangyari sa kaniya.',
  },
  {
    n: '03',
    title: 'Dagdagan ang talaan.',
    body: 'May alam kang kuwento na may ebidensya? Ipasa ito. Susuriin muna bago ilagay sa mapa.',
  },
]

export default function Pambungad() {
  return (
    <>
      {/* Dateline */}
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-b border-ink py-3 text-sm uppercase leading-none tracking-[0.06em] text-muted">
          <span>Blg. 01</span>
          <span>Setyembre 1972 – Pebrero 1986</span>
          <span>Isang interaktibong babasahin</span>
        </div>
      </div>

      {/* Hero */}
      <section className="wrap pb-20 pt-12 md:pb-28 md:pt-16">
        <h1 className="display text-[clamp(88px,15vw,232px)] leading-[0.86]">
          Hindi sila
          <br />
          numero.
        </h1>
        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {/* Left column intentionally empty */}
          <div aria-hidden="true" />
          <div className="max-w-[52ch]">
            <p className="text-[19px] leading-[1.6]">
              Isang babasahin tungkol sa bawat kilalang biktima ng Batas Militar. Galawin ang panahon sa mapa,
              pindutin ang isang marka, at kilalanin sila nang isa-isa.
            </p>
            <Button to="/mapa" className="mt-8">
              Buksan ang mapa →
            </Button>
          </div>
        </div>
      </section>

      {/* Paano basahin */}
      <section className="wrap pb-20 md:pb-28">
        <div className="rule-heavy pt-5">
          <h2 className="text-sm font-bold uppercase leading-none tracking-[0.06em]">Paano basahin</h2>
          <ol className="mt-10 grid md:grid-cols-3">
            {STEPS.map(({ n, title, body }, i) => (
              <li
                key={n}
                className={`py-6 md:py-0 ${i > 0 ? 'max-md:rule-thin md:border-l md:border-ink md:pl-8' : ''} ${i < 2 ? 'md:pr-8' : ''}`}
              >
                <p aria-hidden="true" className="display text-[72px] leading-none">
                  {n}
                </p>
                <h3 className="mt-4 text-[22px] font-bold leading-[1.3]">{title}</h3>
                <p className="mt-2 text-[17px] leading-[1.55]">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ink block */}
      <section className="ink-block">
        <div className="wrap grid gap-x-16 gap-y-10 py-20 md:grid-cols-2 md:items-end md:py-28">
          <div>
            <p className="display text-[clamp(120px,17vw,248px)] leading-[0.82]">11,103</p>
            <p className="mt-4 text-[28px] font-bold leading-[1.2]">ang kinilala ng estado bilang biktima.</p>
          </div>
          <div className="border-t border-paper pt-5">
            <p className="max-w-[52ch] text-[19px] leading-[1.6]">
              Mula sa 75,730 na naghain ng claim sa Human Rights Victims' Claims Board. Sa mapang ito,{' '}
              {published.length} pa lamang ang may pangalan at kuwento.
            </p>
            <Button to="/mag-ambag" variant="secondary" className="mt-8">
              Tumulong punan ang talaan →
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
