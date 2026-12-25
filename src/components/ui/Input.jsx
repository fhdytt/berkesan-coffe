export default function Input({
  label,
  error,
  id,
  className = '',
  containerClassName = '',
  ...props
}) {
  return (
    <div className={`space-y-1.5 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="block text-xs font-bold uppercase tracking-wide text-forest/80">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full px-4 py-2.5 rounded-xl border bg-white text-dark outline-none transition-colors focus:border-forest ${
          error ? 'border-red-500 focus:border-red-500' : 'border-forest/20'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
    </div>
  )
}
