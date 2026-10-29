import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Accordion({ items, allowMultiple = false }) {
  const [openIndexes, setOpenIndexes] = useState([0])

  const toggleItem = (index) => {
    setOpenIndexes((current) => {
      if (current.includes(index)) {
        return allowMultiple ? current.filter((item) => item !== index) : []
      }

      return allowMultiple ? [...current, index] : [index]
    })
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index)

        return (
          <div key={item.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-slate-900">{item.question}</span>
              <ChevronDown className={`h-5 w-5 text-brand-crimson transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen ? <div className="border-t border-slate-200 px-5 py-4 text-sm leading-7 text-slate-600">{item.answer}</div> : null}
          </div>
        )
      })}
    </div>
  )
}
