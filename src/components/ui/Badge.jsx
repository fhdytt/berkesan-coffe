const STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-800 border-amber-200',
  diproses: 'bg-blue-100 text-blue-800 border-blue-200',
  selesai: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  dibatalkan: 'bg-red-100 text-red-700 border-red-200',
  paid: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  unpaid: 'bg-amber-100 text-amber-800 border-amber-200',
  failed: 'bg-red-100 text-red-700 border-red-200',
  expired: 'bg-gray-100 text-gray-600 border-gray-200',
  default: 'bg-forest/10 text-forest border-forest/20',
}

export default function Badge({ children, status = 'default', className = '' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.default
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${style} ${className}`}
    >
      {children}
    </span>
  )
}
