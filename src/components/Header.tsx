import { Link, NavLink } from 'react-router'

const NAV = [
  { to: '/', label: 'Pambungad' },
  { to: '/mapa', label: 'Mapa' },
  { to: '/datos', label: 'Datos' },
  { to: '/mag-ambag', label: 'Mag-ambag' },
  { to: '/sanggunian', label: 'Sanggunian' },
]

const current = 'underline underline-offset-[6px] decoration-2'

export default function Header() {
  return (
    <header className="border-b-4 border-ink">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <Link to="/" className="display text-[26px] leading-none">
          Hindi Sila Numero
        </Link>
        <nav aria-label="Pangunahin">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
            {NAV.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end className={({ isActive }) => (isActive ? current : undefined)}>
                  {label}
                </NavLink>
              </li>
            ))}
            {/* /tungkol comes later; for now it points at the footer anchor on home */}
            <li>
              <Link to="/#tungkol">Tungkol</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
