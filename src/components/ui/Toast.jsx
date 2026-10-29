import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ open, message, onClose }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="fixed bottom-5 right-5 z-[90] w-full max-w-sm rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xl shadow-slate-200"
        >
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-emerald-100 p-2 text-emerald-600">
              <CheckCircle2 size={18} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">Message sent</p>
              <p className="mt-1 text-sm text-slate-600">{message}</p>
            </div>
            <button type="button" onClick={onClose} className="rounded-full p-1 text-slate-500 hover:bg-slate-100" aria-label="Dismiss message">
              <X size={16} />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
