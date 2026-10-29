import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import useScrollToTop from '../../hooks/useScrollToTop'

export default function Layout({ children }) {
  useScrollToTop()

  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowButton(window.scrollY > 480)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-brand-cream text-slate-800">
      <Navbar />
      <main>{children}</main>
      <Footer />

      {showButton ? (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-crimson text-white shadow-lg shadow-brand-crimson/30 transition hover:-translate-y-1 hover:bg-brand-crimson-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
        >
          <ArrowUp size={18} />
        </button>
      ) : null}
    </div>
  )
}
