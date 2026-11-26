import type { ComponentProps } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-[52px] items-center justify-center gap-3 px-7 py-3 text-center text-[17px] font-bold uppercase leading-tight tracking-[0.03em]'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper',
  // On ink blocks only
  secondary: 'border-2 border-paper text-paper focus-visible:outline-paper',
}

type Props =
  | ({ variant?: Variant; to: string } & Omit<ComponentProps<typeof Link>, 'to'>)
  | ({ variant?: Variant; to?: undefined } & ComponentProps<'button'>)

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (props.to !== undefined) return <Link {...props} className={cls} />
  const { to: _, ...rest } = props
  return <button type="button" {...rest} className={cls} />
}
