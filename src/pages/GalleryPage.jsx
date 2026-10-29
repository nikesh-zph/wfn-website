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

  // Reset batch when the filter changes
  useEffect(() => {
    setVisibleCount(BATCH_SIZE)
  }, [activeFilter])

  // Load more as the user scrolls near the bottom
  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasMore) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((count) => count + BATCH_SIZE)
        }
      },
      { rootMargin: '300px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, visibleCount, activeFilter])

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

  // Lock page scroll while the lightbox is open, restore it after
  useEffect(() => {
    if (selectedIndex === null) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [selectedIndex === null])

  // Keyboard controls
  useEffect(() => {
    if (selectedIndex === null) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIndex, closeLightbox, onNext, onPrev])

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Stories from the field"
        description="A closer look at the people, places, and moments that inspire our work across Nepal."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="bg-brand-cream pb-20 sm:pb-24">
        {/* Sticky, horizontally scrollable filter bar */}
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
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, index) => (
                <Reveal key={item.id} delay={(index % 3) * 0.05}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="group relative block w-full overflow-hidden rounded-[24px] text-left shadow-sm"
                    aria-label={`Open gallery image: ${item.title}`}
                  >
                    <GalleryImage item={item} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent opacity-80" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold">
                        {item.category}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white/90">
                        View photo <ArrowRight size={14} />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          )}

          {/* Infinite-scroll trigger */}
          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center py-10">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + BATCH_SIZE)}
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