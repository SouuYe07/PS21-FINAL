import Button from './Button.tsx'
import { MAX_MONTH, monthLabel } from '../lib/months.ts'

type Props = {
  value: number
  onChange: (month: number) => void
  playing: boolean
  onTogglePlay: () => void
}

const YEARS = Array.from({ length: 14 }, (_, i) => 1973 + i)
const pct = (month: number) => `${(month / MAX_MONTH) * 100}%`
const yearMonth = (year: number) => (year - 1972) * 12 - 8

// The thumb is 18px wide, so its centre travels 9px in from each edge.
// Ticks and notes sit in the same inset so they line up with the thumb.
const INSET = 'mx-[9px]'

export default function Timeline({ value, onChange, playing, onTogglePlay }: Props) {
  return (
    <div className="rule-heavy pt-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button onClick={onTogglePlay} className="min-w-[160px]">
          {playing ? 'Ihinto' : 'Simulan'}
        </Button>
        <p className="text-base leading-normal text-muted">Galawin ang guhit para baguhin ang panahon.</p>
      </div>

      <input
        type="range"
        min={0}
        max={MAX_MONTH}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Petsa"
        aria-valuetext={monthLabel(value)}
        className="timeline-range mt-8"
      />

      {/* Year ticks: every year marked; on phones only every other label */}
      <div aria-hidden="true" className={`relative ${INSET} h-8`}>
        {YEARS.map((year, i) => (
          <span
            key={year}
            className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
            style={{ left: pct(yearMonth(year)) }}
          >
            <span className="h-2 w-px bg-ink" />
            <span className={`mt-1 text-[13px] font-semibold leading-none ${i % 2 ? 'max-sm:hidden' : ''}`}>
              {year}
            </span>
          </span>
        ))}
      </div>

      {/* Notes row: second note starts at Jan 1981 (62.1%) */}
      <div className={`rule-thin ${INSET} mt-4 grid gap-3 pt-3 text-sm leading-normal md:grid-cols-[62.1%_1fr] md:gap-0`}>
        <p className="md:pr-8">
          <strong className="font-bold">SET. 1972</strong>&ensp;Idineklara ang Batas Militar sa Proklamasyon Blg. 1081.
        </p>
        <p>
          <strong className="font-bold">ENE. 1981</strong>&ensp;Opisyal na inalis, ngunit nagpatuloy ang pang-aabuso hanggang EDSA.
        </p>
      </div>
    </div>
  )
}
