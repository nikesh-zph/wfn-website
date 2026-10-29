import { Link } from 'react-router-dom'
import classNames from '../../utils/classNames'

const variants = {
  primary: 'bg-brand-navy text-white hover:bg-brand-navy-soft shadow-lg shadow-brand-navy/25',
  secondary: 'bg-brand-navy text-white hover:bg-brand-navy-soft',
  outline: 'border border-brand-navy/30 bg-white text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white',
  ghost: 'text-brand-navy hover:bg-brand-cream',
}

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-5 py-3 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  href,
  type = 'button',
  ...props
}) {
  const sharedClasses = classNames(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70',
    variants[variant],
    sizes[size],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={sharedClasses} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={sharedClasses} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={sharedClasses} {...props}>
      {children}
    </button>
  )
}
