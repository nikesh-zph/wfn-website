import { useMemo, useState } from 'react'
import { ArrowRight, MapPin, Target } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { programCategories, programs } from '../data/programs'
import usePageMetadata from '../hooks/usePageMetadata'

export function ProgramsPage() {
  usePageMetadata({
    title: 'Programs',
    description: 'Explore Work for Nepal’s education, health, livelihood, and community development programs across Nepal.',
  })

  const [activeFilter, setActiveFilter] = useState('All')

  const filteredPrograms = useMemo(() => {
    if (activeFilter === 'All') return programs
    return programs.filter((program) => program.category === activeFilter)
  }, [activeFilter])

  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Support pathways to opportunity and resilience."
        description="Our initiatives are designed with communities in mind—practical, inclusive, and rooted in long-term impact."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Programs' }]}
      />

      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <div className="flex flex-wrap gap-3">
            {programCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === category
                    ? 'bg-brand-crimson text-white shadow-lg shadow-brand-crimson/20'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-crimson hover:text-brand-crimson'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredPrograms.map((program, index) => (
              <Reveal key={program.slug} delay={index * 0.06}>
                <Card className="group overflow-hidden">
                  <div className="overflow-hidden">
                    <img src={program.image} alt={program.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-brand-crimson/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-crimson">
                        {program.category}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{program.badge}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{program.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{program.summary}</p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                      <span className="text-sm font-semibold text-slate-500">{program.impact}</span>
                      <Link to={`/programs/${program.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-crimson transition hover:text-brand-crimson-dark">
                        Read more <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

export function ProgramDetailPage() {
  const { slug } = useParams()
  const program = programs.find((item) => item.slug === slug)

  if (!program) {
    return <div className="px-4 py-20 text-center text-slate-600">Program not found.</div>
  }

  usePageMetadata({
    title: program.title,
    description: program.summary,
  })

  return (
    <>
      <PageHeader
        eyebrow="Program Spotlight"
        title={program.title}
        description={program.summary}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Programs', to: '/programs' }, { label: program.title }]}
      />

      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <img src={program.image} alt={program.title} className="h-[420px] w-full rounded-[28px] object-cover shadow-[0_25px_50px_rgba(15,23,42,0.12)]" />
            </div>
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_30px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-brand-crimson/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-crimson">{program.category}</span>
              </div>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-brand-crimson" />
                  <span>{program.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Target size={18} className="text-brand-crimson" />
                  <span>{program.impact}</span>
                </div>
              </div>
              <p className="mt-6 text-base leading-8 text-slate-600">{program.description}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary" size="lg" className="!rounded-full">
                  Support this program
                </Button>
                <Button to="/programs" variant="outline" size="lg" className="!rounded-full">
                  Back to programs
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading eyebrow="Program goals" title="What this initiative is working toward" />
            </div>
            <div className="space-y-4">
              {program.goals.map((goal) => (
                <div key={goal} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base font-medium text-slate-700 shadow-sm">
                  {goal}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
