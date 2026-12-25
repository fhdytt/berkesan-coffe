import { useEffect } from 'react'

export default function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} rounded-2xl bg-[#fffdf8] text-dark shadow-2xl border border-forest/15 overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || onClose) && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-forest/10">
            <h3 className="text-lg font-black">{title}</h3>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-forest/10 text-forest hover:bg-forest/20 transition-colors cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
