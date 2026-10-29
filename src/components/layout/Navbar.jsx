import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../../data/siteConfig'
import Button from '../ui/Button'
import classNames from '../../utils/classNames'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32)

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const isHomePage = location.pathname === '/'

  const navClassName = classNames(
    'fixed inset-x-0 top-0 z-50 transition-all duration-300',
    isHomePage && !scrolled
      ? 'bg-transparent text-white'
      : 'bg-white/95 text-slate-900 shadow-[0_10px_25px_rgba(15,23,42,0.08)] backdrop-blur-md',
  )

  return (
    <header className={navClassName}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="flex items-center gap-3"
          aria-label="Work for Nepal home"
        >
          <img
            src="https://wfn.org.np/storage/2023/09/wfn-logo.png"
            alt="Work for Nepal logo"
            className="h-12 w-auto max-w-[160px] object-contain sm:h-14"
          />

          <div className="leading-tight">
            <div
              className={classNames(
                'text-lg font-black tracking-tight',
                isHomePage && !scrolled ? 'text-white' : 'text-slate-900',
              )}
            >
              Work for Nepal
            </div>

            <div
              className={classNames(
                'text-[10px] uppercase tracking-[0.22em]',
                isHomePage && !scrolled ? 'text-slate-200' : 'text-slate-500',
              )}
            >
              Community impact
            </div>
          </div>
        </NavLink>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                classNames(
                  'relative inline-flex items-center pb-1 text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-brand-crimson after:transition-transform after:duration-200 hover:text-brand-crimson',
                  isHomePage && !scrolled
                    ? 'text-white after:bg-white'
                    : 'text-slate-700',
                  isActive
                    ? 'text-brand-crimson after:scale-x-100'
                    : 'after:scale-x-0',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            to="/contact"
            variant="secondary"
            size="md"
            className="!rounded-full"
          >
            Get Involved
            <ArrowRight size={16} />
          </Button>
        </div>

        <button
          type="button"
          className={classNames(
            'inline-flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden',
            isHomePage && !scrolled
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-100',
          )}
          onClick={() => setIsOpen((value) => !value)}
          aria-label={
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="border-t border-slate-200 bg-white shadow-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6">
              {siteConfig.navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    classNames(
                      'rounded-xl px-3 py-2 text-base font-medium transition',
                      isActive
                        ? 'bg-brand-crimson/10 text-brand-crimson'
                        : 'text-slate-700 hover:bg-slate-100',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <Button
                to="/contact"
                variant="secondary"
                size="md"
                className="w-full justify-center !rounded-full"
              >
                Get Involved
                <ArrowRight size={16} />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
