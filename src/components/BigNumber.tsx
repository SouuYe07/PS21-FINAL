import type { ReactNode } from 'react'

type Props = {
  bilang: string
  label: string
  children: ReactNode // source line + refs
  first?: boolean
}

// One Datos row: big number left, label and source right
export default function BigNumber({ bilang, label, children, first }: Props) {
  return (
    <div
      className={`grid gap-x-12 gap-y-4 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end ${first ? 'rule-heavy' : 'rule-thin'}`}
    >
      <p className="display text-[clamp(120px,17vw,248px)] leading-[0.82]">{bilang}</p>
      <div className="max-w-[52ch]">
        <p className="text-[28px] font-bold leading-[1.2]">{label}</p>
        <p className="mt-3 text-[15px] leading-normal text-muted">{children}</p>
      </div>
    </div>
  )
}
