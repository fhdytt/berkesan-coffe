import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/login', label: 'Login' },
  { to: '/admin', label: 'Admin' },
  { to: '/kasir', label: 'Kasir' },
]

export default function PlaceholderPage({ title, owner, description, filePath }) {
  return (
    <div className="min-h-screen bg-dark text-cream flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-3xl border border-lime/20 bg-white/5 p-8 space-y-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/berkesan_logo.png"
            alt="Berkesan Coffee"
            className="w-12 h-12 rounded-xl bg-forest p-2 object-contain"
          />
          <div>
            <p className="text-xs uppercase tracking-widest text-lime font-semibold">
              Berkesan Coffee — Revamp
            </p>
            <h1 className="text-2xl font-bold">{title}</h1>
          </div>
        </div>

        <p className="text-sm text-cream/75">{description}</p>

        <div className="rounded-xl bg-black/40 border border-lime/15 p-4 text-sm space-y-1">
          <p>
            <span className="text-lime font-semibold">Penanggung jawab:</span> {owner}
          </p>
          <p>
            <span className="text-lime font-semibold">File kerja:</span>{' '}
            <code className="text-xs bg-white/10 px-1.5 py-0.5 rounded">{filePath}</code>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-lime/25 text-lime hover:bg-forest hover:text-cream transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
