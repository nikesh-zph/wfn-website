import { Link } from 'react-router-dom'
import { ArrowUp, HeartHandshake, Mail, MapPin, Phone, Send } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import Button from '../ui/Button'
import Container from '../ui/Container'

/* Brand icons as inline SVG (lucide is phasing out brand logos). */
const svgProps = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true }
const socialIcons = {
  facebook: (p) => (
    <svg {...svgProps} {...p}>
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
    </svg>
  ),
  instagram: (p) => (
    <svg {...svgProps} fill="none" stroke="currentColor" strokeWidth="2" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  twitter: (p) => (
    <svg {...svgProps} {...p}>
      <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
    </svg>
  ),
  linkedin: (p) => (
    <svg {...svgProps} {...p}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z" />
    </svg>
  ),
  youtube: (p) => (
    <svg {...svgProps} {...p}>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-4.8.5-4.8s0-3.2-.5-4.8zM9.8 15.1V8.9l5.7 3.1-5.7 3.1z" />
    </svg>
  ),
}

const programs = [
  { label: 'Education', to: '/programs#education' },
  { label: 'Skills Training', to: '/programs#skills' },
  { label: 'Health Outreach', to: '/programs#health' },
  { label: 'Livelihood', to: '/programs#livelihood' },
  { label: 'Environment', to: '/programs#environment' },
]

// Add { label, to } items here once these pages exist, e.g. { label: 'Privacy Policy', to: '/privacy' }
const legalLinks = []

const fallbackTagline =
  'A non-profit, non-political social organization from Kamal, Jhapa, serving needy and vulnerable people through education, health, and community support.'

const linkClass =
  'rounded transition-colors hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950'

function FooterHeading({ children }) {
  return (
    <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-white">
      {children}
      <span className="mt-2 block h-0.5 w-8 rounded-full bg-brand-crimson" aria-hidden="true" />
    </h3>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const navLinks = siteConfig.navLinks ?? []
  const socialLinks = siteConfig.socialLinks ?? []
  const registration = siteConfig.registration ?? []
  const phoneNumbers = siteConfig.phones ?? [siteConfig.phone]
  const email = siteConfig.email
  const address = siteConfig.address

  return (
    <footer className="relative bg-slate-950 text-slate-300" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>

      {/* Call to action band */}
      <div className="bg-[linear-gradient(135deg,#0b2a5b,#dc143c)]">
        <Container className="flex flex-col items-start gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <HeartHandshake size={26} className="text-brand-gold" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">Be part of the change</p>
              <p className="mt-1 text-sm text-white/85">
                Every small gift helps a child, a family or a village.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              to="/donate"
              variant="secondary"
              size="lg"
              className="!rounded-full bg-brand-gold text-slate-900 hover:bg-white"
            >
              Donate Now
            </Button>
            <Button
              to="/contact"
              variant="outline"
              size="lg"
              className="!rounded-full bg-brand-gold text-slate-900 hover:bg-white"
            >
              Volunteer
            </Button>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link to="/" className={`mb-5 inline-flex items-center gap-3 ${linkClass}`} aria-label="Work for Nepal home">
              <img
                src="https://wfn.org.np/storage/2023/09/wfn-logo.png"
                alt="Work for Nepal logo"
                className="h-12 w-auto max-w-[160px] object-contain sm:h-14"
              />
              <span className="hidden sm:block">
                <span className="block text-lg font-black text-white">Work for Nepal</span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  Community impact
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-slate-400">{siteConfig.tagline || fallbackTagline}</p>

            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-3" aria-label="Social media">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.icon?.toLowerCase()] || Send
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} (opens in a new tab)`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-slate-300 transition hover:-translate-y-0.5 hover:border-brand-crimson hover:bg-brand-crimson hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                      >
                        <Icon />
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Quick links */}
          {navLinks.length > 0 && (
            <nav aria-label="Quick links">
              <FooterHeading>Quick Links</FooterHeading>
              <ul className="space-y-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Programs */}
          <nav aria-label="Programs">
            <FooterHeading>Programs</FooterHeading>
            <ul className="space-y-3 text-sm">
              {programs.map((program) => (
                <li key={program.label}>
                  <Link to={program.to} className={linkClass}>
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <FooterHeading>Contact</FooterHeading>
            <address className="space-y-4 text-sm not-italic">
              {address && (
                <p className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                  <span>{address}</span>
                </p>
              )}
              {phoneNumbers.length > 0 && (
                <div className="space-y-2">
                  {phoneNumbers.map((number) => (
                    <p key={number} className="flex items-start gap-3">
                      <Phone size={16} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                      <a href={`tel:${number.replace(/[^\d+]/g, '')}`} className={linkClass}>
                        {number}
                      </a>
                    </p>
                  ))}
                </div>
              )}
              {email && (
                <p className="flex items-start gap-3">
                  <Mail size={16} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                  <a href={`mailto:${email}`} className={`break-all ${linkClass}`}>
                    {email}
                  </a>
                </p>
              )}
            </address>

            {registration.length > 0 && (
              <dl className="mt-8 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
                {registration.map((item) => (
                  <div key={item.label}>
                    <dt className="uppercase tracking-[0.14em] text-slate-500">{item.label}</dt>
                    <dd className="mt-0.5 font-semibold text-slate-200">{item.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Work for Nepal. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`inline-flex items-center gap-1.5 ${linkClass}`}
            >
              Back to top <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}