import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ImageIcon } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Container from '../components/ui/Container'
import Lightbox from '../components/ui/Lightbox'
import Reveal from '../components/ui/Reveal'
import { gallery, galleryCategories } from '../data/gallery'
import usePageMetadata from '../hooks/usePageMetadata'

const BATCH_SIZE = 9

function GalleryImage({ item }) {
  const [failed, setFailed] = useState(false)

  if (!item.src || failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[linear-gradient(135deg,#0b2a5b,#dc143c)]">
        <ImageIcon size={40} className="text-white/70" />
      </div>
    )
  }

  return (
    <img
      src={item.src}
      alt={item.alt || item.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
    />
  )
}

export default function GalleryPage() {
  usePageMetadata({
    title: 'Gallery',
    description:
      'Browse photo stories from Work for Nepal’s programs, community events, and field impact across Nepal.',
  })

  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE)
  const sentinelRef = useRef(null)

  const filteredGallery = useMemo(() => {
    if (activeFilter === 'All') return gallery
    return gallery.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  const visibleItems = filteredGallery.slice(0, visibleCount)
  const hasMore = visibleCount < filteredGallery.length
  const isOpen = selectedIndex !== null

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(count + BATCH_SIZE, filteredGallery.length))
  }, [filteredGallery.length])

  // Reset batch + close lightbox when the filter changes
  useEffect(() => {
    setVisibleCount(BATCH_SIZE)
    setSelectedIndex(null)
  }, [activeFilter])

  // Infinite scroll: re-observe after every batch so it keeps loading
  // if the sentinel is still on screen (short pages / big monitors)
  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasMore || isOpen) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore()
      },
      { rootMargin: '0px 0px 400px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, isOpen, loadMore, visibleCount])

  const closeLightbox = useCallback(() => setSelectedIndex(null), [])

  const onNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return 0
      return current === filteredGallery.length - 1 ? 0 : current + 1
    })
  }, [filteredGallery.length])

  const onPrev = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return filteredGallery.length - 1
      return current === 0 ? filteredGallery.length - 1 : current - 1
    })
  }, [filteredGallery.length])

  // Lock scroll while lightbox is open; always fully unlock on close
  useEffect(() => {
    if (!isOpen) return undefined

    const scrollY = window.scrollY
    const { body } = document
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.overflow = 'hidden'

    return () => {
      body.style.position = ''
      body.style.top = ''
      body.style.left = ''
      body.style.right = ''
      body.style.overflow = ''
      window.scrollTo(0, scrollY)
    }
  }, [isOpen])

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeLightbox, onNext, onPrev])

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Stories from the field"
        description="A closer look at the people, places, and moments that inspire our work across Nepal."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="bg-brand-cream pb-20 sm:pb-24">
        {/* Sticky filter bar — adjust top-0 to your navbar height if it's fixed, e.g. top-16 */}
        <div className="sticky top-0 z-30 border-b border-slate-200/70 bg-brand-cream/90 backdrop-blur">
          <Container>
            <div className="flex gap-3 overflow-x-auto py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {galleryCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeFilter === category
                      ? 'bg-brand-crimson text-white shadow-lg shadow-brand-crimson/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-crimson hover:text-brand-crimson'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Container>
        </div>

        <Container>
          {filteredGallery.length === 0 ? (
            <p className="py-20 text-center text-slate-600">No photos in this category yet.</p>
          ) : (
            <div className="mt-10 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex min-w-max gap-5">
                {visibleItems.map((item, index) => (
                  <Reveal key={item.id} delay={(index % 3) * 0.05}>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="group block w-[280px] shrink-0 overflow-hidden rounded-[24px] border border-slate-200 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_35px_rgba(15,23,42,0.08)] sm:w-[340px]"
                      aria-label={`Open gallery image: ${item.title}`}
                    >
                      <div className="overflow-hidden">
                        <GalleryImage item={item} />
                      </div>
                      <div className="p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-crimson">
                          {item.category}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                          View photo <ArrowRight size={14} />
                        </span>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center py-10">
              <button
                type="button"
                onClick={loadMore}
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-brand-navy shadow-sm transition hover:border-brand-crimson hover:text-brand-crimson"
              >
                Load more
              </button>
            </div>
          )}
        </Container>
      </section>

      <Lightbox
        images={filteredGallery}
        index={selectedIndex}
        onClose={closeLightbox}
        onNext={onNext}
        onPrev={onPrev}
      />
    </>
  )
}