import BigNumber from '../components/BigNumber.tsx'
import { Refs } from '../components/Ref.tsx'
import rows from '../data/bilang.json'
import { published } from '../lib/victims.ts'

export default function Datos() {
  return (
    <>
      <section className="wrap grid gap-x-12 gap-y-6 pb-16 pt-12 md:grid-cols-2 md:items-end md:pt-16">
        <h1 className="display text-[clamp(64px,8vw,112px)]">Ang mga bilang</h1>
        <p className="max-w-[52ch] text-[19px] leading-[1.6]">
          Hindi magkakapareho ang mga talaan. Iba-iba ang saklaw na panahon at paraan ng pagbilang. Kaya kasama ng
          bawat bilang ang pinagmulan nito.
        </p>
      </section>

      <section className="wrap pb-20 md:pb-28">
        {rows.map((r, i) => (
          <BigNumber key={r.bilang} bilang={r.bilang} label={r.label} first={i === 0}>
            {r.source} <Refs ids={r.refs} />
          </BigNumber>
        ))}
      </section>

      <section className="ink-block">
        <div className="wrap grid gap-x-16 gap-y-10 py-20 md:grid-cols-2 md:items-end md:py-28">
          <div>
            <p className="display text-[clamp(120px,17vw,248px)] leading-[0.82]">11,103</p>
            <p className="mt-4 text-[28px] font-bold leading-[1.2]">kinilala, mula sa 75,730 na naghain</p>
          </div>
          <div className="border-t border-paper pt-5 text-[19px] leading-[1.6]">
            <p className="max-w-[52ch]">
              Human Rights Victims' Claims Board, sa ilalim ng R.A. 10368. Natapos ang operasyon nito noong Mayo
              2018. <Refs ids={['ra-10368', 'inquirer-hrvcb-2018', 'chr-2018']} />
            </p>
            <p className="mt-4 font-bold">Sa mapang ito: {published.length} na may pangalan at kuwento.</p>
          </div>
        </div>
      </section>
    </>
  )
}
