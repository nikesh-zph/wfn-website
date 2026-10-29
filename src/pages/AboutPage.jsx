import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  Droplets,
  Eye,
  Flag,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Target,
  Users,
} from 'lucide-react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import TeamSection from '../components/sections/TeamSections'
import { siteConfig } from '../data/siteConfig'
import { works } from '../data/works'
import usePageMetadata from '../hooks/usePageMetadata'

// Fill these in when you have the official statements. They only show when not empty.
const vision = ''
const goal = ''

// Add supporting agencies / working partners here: { name: 'Agency name', logo: '/images/partners/x.png' }
const partners = []

const mission =
  'To conduct skill orientation training and provide social support through human rights and awareness on life and social challenges, followed by re-enforcement training, so that people can live a better life through better education, by establishing a public library and a public relations center.'

const focusAreas = [
  'Health & sanitation',
  'Psychosocial support',
  'Personality development',
  'Education consultation',
  'Children’s rights & duties',
  'Agriculture',
  'Life skill development',
  'Orphan support unit',
  'Shelter support',
  'Skill orientation training',
  'Human rights awareness',
  'Public library',
]

const objectives = [
  'Make people aware of environment protection issues.',
  'Provide basic educational support to children below the poverty line, orphans and talented students.',
  'Assist victims of natural calamities through bio-psychosocial support.',
  'Promote appropriate technologies that meet basic needs and improve livelihoods.',
  'Provide psychosocial support to school teachers, students and parents.',
  'Offer technical, human resource and management support for income-generating activities.',
  'Conduct studies and exchange experiences on rural development with other NGOs.',
  'Conduct school health programs.',
  'Assist agricultural support programs.',
  'Support elderly, disabled and vulnerable people.',
  'Motivate people to unite and work collectively for community development.',
  'Establish a public library for learners.',
]

const quickFacts = [
  { label: 'Established', value: `${siteConfig.founded} (${siteConfig.foundedBS} BS)` },
  { label: 'Based in', value: 'Kamal Rural Municipality, Jhapa' },
  { label: 'Registration No.', value: '2355' },
  { label: 'Social Welfare Council', value: 'Reg. No. 42655' },
]

const heroTiles = [
  { icon: GraduationCap, label: 'Education' },
  { icon: Droplets, label: 'Pure water' },
  { icon: Users, label: 'Community' },
]

export default function AboutPage() {
  usePageMetadata({
    title: 'About Us',
    description:
      'Work For Nepal is a non-profit, non-political social organization in Kamal Rural Municipality, Jhapa, serving needy and vulnerable people since 2015.',
  })

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Serving the needy, uplifting communities"
        description="A non-governmental, non-profit, non-political and non-religious social organization from Kamal, Jhapa."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#0b2a5b,#dc143c)] p-8 text-white shadow-[0_28px_60px_rgba(15,23,42,0.15)]">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-gold/25 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                      <HeartHandshake size={34} className="text-brand-gold" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {heroTiles.map(({ icon: Icon, label }) => (
                        <div
                          key={label}
                          className="flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur"
                        >
                          <Icon size={24} className="text-brand-gold" />
                          <span className="text-xs font-semibold">{label}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <p className="font-display text-3xl font-bold leading-tight">Work For Nepal</p>
                      <p className="mt-2 text-sm text-white/85">
                        Serving needy and vulnerable people since {siteConfig.founded}.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 right-4 max-w-[230px] rounded-2xl bg-brand-crimson p-5 text-white shadow-xl sm:right-[-1.5rem]">
                  <p className="font-display text-4xl font-bold">{new Date().getFullYear() - siteConfig.founded}+</p>
                  <p className="mt-1 text-sm text-white/90">years of humanitarian service in Jhapa and beyond</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <SectionHeading
                  eyebrow="Who we are"
                  title="Work For Nepal (WFN)"
                  description="A social organization rooted in Kamal Rural Municipality, Jhapa."
                />
                <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
                  <p>
                    WFN was registered at the District Administration Office, Jhapa in 2015 (2071 BS) under section 4 of the Association Registration Act, 2034 BS, and is affiliated with the Social Welfare Council. From our office in Kamal, we serve needy and vulnerable people through humanitarian support in Jhapa, Morang and neighboring districts.
                  </p>
                  <p>
                    We work with a shared vision: to raise awareness of basic human challenges and needs, and to uplift local people so they can live with dignity and stand on their own feet.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button to="/programs" variant="primary" size="lg" className="!rounded-full">
                    Our Programs <ArrowRight size={18} />
                  </Button>
                  <Button to="/contact" variant="outline" size="lg" className="!rounded-full">
                    Contact Us
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* QUICK FACTS */}
      <section className="pb-20">
        <Container>
          <div className="grid gap-4 rounded-[28px] bg-brand-navy p-6 text-white shadow-[0_25px_60px_rgba(11,42,91,0.25)] sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {quickFacts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.06}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">{fact.label}</p>
                  <p className="mt-2 text-lg font-semibold leading-snug">{fact.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* MISSION / VISION / GOAL */}
      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our direction"
            title="Mission, vision & goal"
            description="What guides every program, visit and decision at WFN."
            centered
          />

          <Reveal>
            <div className="mt-12 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0b2a5b,#dc143c)] p-8 text-white shadow-[0_30px_70px_rgba(11,42,91,0.22)] sm:p-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                  <Target size={28} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Our mission</p>
                  <p className="mt-3 font-display text-xl leading-9 sm:text-2xl sm:leading-10">{mission}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {(vision || goal) && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                vision && { icon: Eye, title: 'Our vision', text: vision },
                goal && { icon: Flag, title: 'Our goal', text: goal },
              ]
                .filter(Boolean)
                .map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <div className="h-full rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-crimson/10 text-brand-crimson">
                        <item.icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-brand-navy">{item.title}</h3>
                      <p className="mt-3 leading-8 text-slate-600">{item.text}</p>
                    </div>
                  </Reveal>
                ))}
            </div>
          )}
        </Container>
      </section>

      {/* FOCUS AREAS */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we cover"
            title="Issues we work on with communities"
            description="From the health of local youth to self-reliance for villagers, our work reaches many parts of daily life."
            centered
          />
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {focusAreas.map((area, index) => (
              <Reveal key={area} delay={(index % 6) * 0.04}>
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-brand-navy shadow-sm transition hover:-translate-y-1 hover:border-brand-crimson hover:text-brand-crimson">
                  <BadgeCheck size={16} className="text-brand-crimson" />
                  {area}
                </span>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* OBJECTIVES */}
      <section className="relative isolate overflow-hidden bg-brand-navy py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-crimson/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
        <Container>
          <div className="relative">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Objectives</p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">What we work to achieve</h2>
              </div>
            </Reveal>

            <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {objectives.map((text, index) => (
                <Reveal key={text} delay={(index % 3) * 0.06}>
                  <li className="flex h-full gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:bg-white/10">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold font-bold text-slate-900">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-7 text-slate-200">{text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* PREVIOUS ACHIEVEMENTS */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Previous activities"
            title="Achievements & activities, in brief"
            description="A few moments from our work with children, schools and village families."
            centered
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {works.map((work, index) => (
              <Reveal key={work.id} delay={index * 0.08}>
                <article className="group h-full overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(15,23,42,0.1)]">
                  <div className="aspect-[4/3] overflow-hidden">
                    {work.image ? (
                      <img
                        src={work.image}
                        alt={work.alt || work.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#0b2a5b,#dc143c)]">
                        <HeartHandshake size={44} className="text-brand-gold" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-crimson">{work.tag}</span>
                    <h3 className="mt-2 text-lg font-bold text-brand-navy">{work.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{work.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SUPPORTING AGENCIES (only shows when you add partners above) */}
      {partners.length > 0 && (
        <section className="bg-brand-cream py-16">
          <Container>
            <SectionHeading eyebrow="Partners" title="Supporting agencies" centered />
            <div className="mt-10 grid grid-cols-2 items-center gap-6 md:grid-cols-4">
              {partners.map((partner) => (
                <div key={partner.name} className="flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-white p-4">
                  {partner.logo ? (
                    <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-center text-sm font-semibold text-brand-navy">{partner.name}</span>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* TEAM */}
      <TeamSection />

      {/* REGISTRATION + DONATE CTA */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <div className="h-full rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-crimson/10 text-brand-crimson">
                  <BookOpenText size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-navy">Registered &amp; accountable</h3>
                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  {siteConfig.registration.map((item) => (
                    <li key={item.label} className="border-b border-slate-100 pb-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
                      <p className="mt-1 font-semibold">{item.value}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2 text-sm text-slate-600">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-brand-crimson" />
                  {siteConfig.address}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-center rounded-[28px] bg-[linear-gradient(135deg,#0b2a5b,#dc143c)] p-8 text-white shadow-[0_30px_70px_rgba(11,42,91,0.22)] sm:p-12">
                <HeartHandshake size={36} className="text-brand-gold" />
                <p className="mt-5 font-display text-3xl leading-snug sm:text-4xl">
                  “No one has ever become poor from giving.”
                </p>
                <p className="mt-3 text-slate-200">
                  Don’t ignore those who are seeking your support. Every small gift helps a child, a family or a village.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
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
                    className="!rounded-full border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    Volunteer
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}