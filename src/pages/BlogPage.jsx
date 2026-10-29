import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import { postCategories, posts } from '../data/posts'
import usePageMetadata from '../hooks/usePageMetadata'

const pageSize = 4

export function BlogPage() {
  usePageMetadata({
    title: 'Blog',
    description: 'Read stories, updates, and reflections from Work for Nepal’s community-centered impact work across Nepal.',
  })

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory
      const term = search.toLowerCase()
      const matchesSearch =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.author.toLowerCase().includes(term)

      return matchesCategory && matchesSearch
    })
  }, [search, activeCategory])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize))
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const featuredPost = posts[0]

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Stories, learning, and hope from Nepal"
        description="Insights from our field teams, volunteers, and community partners as we work together for lasting change."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setCurrentPage(1)
                }}
                placeholder="Search posts"
                aria-label="Search blog posts"
                className="w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              {postCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category)
                    setCurrentPage(1)
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === category
                      ? 'bg-brand-crimson text-white shadow-lg shadow-brand-crimson/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-crimson hover:text-brand-crimson'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <Reveal>
            <Card className="group overflow-hidden">
              <div className="grid items-center lg:grid-cols-[1.1fr_0.9fr]">
                <img src={featuredPost.image} alt={featuredPost.title} className="h-full w-full object-cover lg:h-[400px]" />
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-slate-500">
                    <span>{featuredPost.category}</span>
                    <span>{featuredPost.date}</span>
                  </div>
                  <h2 className="mt-4 text-3xl font-bold text-slate-900">{featuredPost.title}</h2>
                  <p className="mt-4 text-base leading-8 text-slate-600">{featuredPost.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-sm text-slate-500">
                    <span>{featuredPost.author}</span>
                    <Link to={`/blog/${featuredPost.slug}`} className="inline-flex items-center gap-2 font-semibold text-brand-crimson transition hover:text-brand-crimson-dark">
                      Read article <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {paginatedPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <Card className="group h-full overflow-hidden">
                  <img src={post.image} alt={post.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="p-6">
                    <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate-500">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">{post.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-sm text-slate-500">
                      <span>{post.author}</span>
                      <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 font-semibold text-brand-crimson transition hover:text-brand-crimson-dark">
                        Read more <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
              No articles match your search yet.
            </div>
          ) : null}

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm font-medium text-slate-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              disabled={currentPage === totalPages}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </Container>
      </section>
    </>
  )
}

export function BlogDetailPage() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return <div className="px-4 py-20 text-center text-slate-600">Article not found.</div>
  }

  usePageMetadata({
    title: post.title,
    description: post.excerpt,
  })

  const relatedPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <img src={post.image} alt={post.title} className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,42,91,0.82),rgba(220,20,60,0.45))]" />
        <div className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">{post.category}</p>
          <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">{post.title}</h1>
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-200">
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl rounded-[28px] bg-white p-6 shadow-[0_18px_30px_rgba(15,23,42,0.06)] sm:p-10">
            <article className="prose prose-slate max-w-none prose-headings:font-display prose-a:text-brand-crimson">
              {post.content.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-slate-700">
                  {paragraph}
                </p>
              ))}
            </article>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" alt={post.author} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-slate-900">{post.author}</p>
                  <p className="text-sm text-slate-500">Contributor</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button href="https://www.facebook.com/sharer/sharer.php?u=https://workfornepal.org/blog" variant="outline" size="sm" className="!rounded-full">
                  Share
                </Button>
                <Button href="https://twitter.com/intent/tweet?text=Read%20this%20story%20from%20Work%20for%20Nepal" variant="secondary" size="sm" className="!rounded-full">
                  Tweet
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="font-display text-3xl text-slate-900">Related posts</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedPosts.map((item) => (
                <Card key={item.slug} className="group overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-crimson">{item.category}</p>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">{item.title}</h3>
                    <Link to={`/blog/${item.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-crimson">
                      Read more <ArrowRight size={16} />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
