export default function Badge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-brand-crimson/20 bg-brand-crimson/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-crimson ${className}`}>
      {children}
    </span>
  )
}
