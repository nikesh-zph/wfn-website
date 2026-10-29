import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PageHeader({ eyebrow, title, description, breadcrumb = [] }) {
  return (
    <header className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,180,0,0.28),transparent_35%),linear-gradient(135deg,rgba(11,42,91,0.9),rgba(11,42,91,0.75))]"></div>
      <div className="absolute -bottom-16 left-0 right-0 h-32 bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.22),transparent_60%)]"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumb.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-200">
            {breadcrumb.map((item, index) => (
              <div key={item.label} className="flex items-center gap-2">
                {index > 0 ? <ChevronRight size={14} className="text-brand-gold" /> : null}
                {item.to ? (
                  <Link to={item.to} className="transition hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span>{item.label}</span>
                )}
              </div>
            ))}
          </nav>
        ) : null}

        <div className="max-w-3xl">
          {eyebrow ? <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">{eyebrow}</p> : null}
          <h1 className="font-display text-4xl text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {description ? <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">{description}</p> : null}
        </div>
      </div>
    </header>
  )
}
