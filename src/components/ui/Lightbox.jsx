import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Lightbox({ images, index, onClose, onNext, onPrev }) {
  useEffect(() => {
    const handleKeydown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()
    }

    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeydown)
      document.body.style.overflow = ''
    }
  }, [onClose, onNext, onPrev])

  if (!images || images.length === 0 || index === null || index === undefined) return null

  const currentImage = images[index]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/85 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-5xl"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="absolute -right-3 -top-3 z-10 rounded-full bg-white/90 p-2 text-slate-900 shadow-lg ring-1 ring-slate-200 transition hover:bg-white"
            onClick={onClose}
            aria-label="Close gallery view"
          >
            <X size={18} />
          </button>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
            <div className="relative">
              <img src={currentImage.src} alt={currentImage.alt} className="h-[70vh] w-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-4 bg-slate-900 px-5 py-4 text-white">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-brand-gold">{currentImage.category}</p>
                <h3 className="mt-1 text-lg font-semibold">{currentImage.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous image"
                  className="rounded-full border border-white/20 bg-white/5 p-2 transition hover:bg-white/10"
                  onClick={onPrev}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  className="rounded-full border border-white/20 bg-white/5 p-2 transition hover:bg-white/10"
                  onClick={onNext}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
