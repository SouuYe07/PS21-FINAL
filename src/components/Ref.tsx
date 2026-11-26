import { Link } from 'react-router'
import { refNumber } from '../lib/sources.ts'

// Bold [n] that jumps to the entry on the Sanggunian page
export default function Ref({ id }: { id: string }) {
  const n = refNumber(id)
  return (
    <Link to={`/sanggunian#${id}`} className="font-bold">
      [{n ?? '?'}]
    </Link>
  )
}

export function Refs({ ids }: { ids: string[] }) {
  return (
    <span className="inline-flex flex-wrap gap-x-1.5">
      {ids.map((id) => (
        <Ref key={id} id={id} />
      ))}
    </span>
  )
}
