import { ArrowRight, BookOpenText, Droplets, GraduationCap, HeartHandshake, Leaf, Trophy, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { gallery } from '../data/gallery'
import { posts } from '../data/posts'
import { programs } from '../data/programs'
import { siteConfig } from '../data/siteConfig'
import { works } from '../data/works'
import usePageMetadata from '../hooks/usePageMetadata'

const valueIcons = [HeartHandshake, BookOpenText, Users, Leaf]
const workIcons = [GraduationCap, Droplets, HeartHandshake]

const homeHighlights = [
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0000.jpg',
    label: 'Pure water',
    title: 'Clean water for healthier families',
    description:
      'Safe drinking water changes health, school attendance, and daily life for families in vulnerable communities.',
  },
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0013.jpg',
    label: 'Mobility support',
    title: 'Provision of wheelchair support',
    description:
      'Supportive equipment creates movement, dignity, and independence for people facing physical challenges.',
  },
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0009.jpg',
    label: 'Dental care',
    title: 'Dental care for healthier communities',
    description:
      'Basic dental support helps reduce pain, prevent infection, and restore confidence and wellbeing.',
  },
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA00041.jpg',
    label: 'Food support',
    title: 'Food distributions that restore dignity',
    description:
      'Timely food assistance helps families meet urgent needs and regain strength during difficult times.',
  },
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA00031.jpg',
    label: 'Community care',
    title: 'Food distribution support for vulnerable families',
    description:
      'Direct support to families in crisis brings hope, stability, and practical relief when it matters most.',
  },
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0014.jpg',
    label: 'Education support',
    title: 'Education Support Program (ESP)',
    description:
      'School materials and learning opportunities help children rise with confidence and preparation for the future.',
  },
  {
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0010.jpg',
    label: 'Health care',
    title: 'Cataract surgery under HANP',
    description:
      'Timely treatment restores sight and improves quality of life for elders and families facing preventable blindness.',
  },
]

export default function HomePage() {
  usePageMetadata({
    title: 'Home',
    description:
      'Work For Nepal is a non-profit social organization in Kamal, Jhapa, providing humanitarian support, education, health awareness and livelihood skills to vulnerable people.',
  })

  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[620px] overflow-hidden bg-slate-950 sm:min-h-[680px]">
        <div className="absolute inset-0">
          <img
            src="https://wfn.org.np/wp-content/uploads/2026/11/WhatsApp-Image-2026-10-29-at-1.34.13-PM-scaled.jpeg"
            alt="Community members and volunteers at a Work For Nepal program"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full scale-105 object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.72)_0%,rgba(15,23,42,0.65)_38%,rgba(15,23,42,0.28)_100%)]"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pb-32 lg:pt-40">
          <div className="max-w-3xl text-white">
            <Reveal>
              <p className="mb-5 inline-flex rounded-full border border-white/30 bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">
                Serving Jhapa, Morang &amp; neighboring districts since {siteConfig.founded}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-7xl">
                Serving the needy. Uplifting our communities.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">
                Work For Nepal is a non-profit, non-political social organization providing humanitarian support, education, health awareness and livelihood skills to vulnerable people in eastern Nepal.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/donate" variant="primary" size="lg" className="!rounded-full">
                  Donate
                  <ArrowRight size={18} />
                </Button>
                <Button to="/programs" variant="outline" size="lg" className="!rounded-full">
                  Our Programs
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative -mt-8 z-10 px-4 sm:px-6 lg:px-8">
        <Container>
          <div className="grid gap-4 rounded-[30px] border border-brand-navy/10 bg-gradient-to-br from-white via-brand-cream to-white p-4 shadow-[0_24px_70px_rgba(11,42,91,0.12)] sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
            {siteConfig.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08}>
                <div className="rounded-2xl border border-brand-navy/10 bg-white/80 p-5 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_30px_rgba(11,42,91,0.08)]">
                  <div className="text-3xl font-black text-brand-navy sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm uppercase tracking-[0.16em] text-slate-600">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* OUR STORY */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="overflow-hidden rounded-[28px] shadow-[0_28px_60px_rgba(15,23,42,0.12)]">
                <img
                  loading="lazy"
                  decoding="async"
                  src="https://wfn.org.np/storage/2023/10/IMG20230517113952-709x400.jpg"
                  alt="Young community members collaborating on local development"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <SectionHeading
                  eyebrow="Who we are"
                  title="A grassroots organization from Kamal, Jhapa."
                  description="Registered in 2015 (2071 BS), WFN serves needy and vulnerable people through humanitarian support in Jhapa, Morang and neighboring districts."
                />
                <p className="mt-6 text-base leading-8 text-slate-600">
                  We work on health and sanitation, psychosocial wellbeing, education, children's rights, agriculture and life skills, so villagers can become independent and self-reliant. We also run orphan support, skill orientation training and a public library.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-brand-crimson transition hover:text-brand-crimson-dark">
                    Learn more <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* BLOG */}
      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Updates" title="Latest updates from the field" description="News, reflections, and stories from the communities we serve." centered />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {posts.slice(0, 3).map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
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
        </Container>
      </section>

      {/* FEATURED HIGHLIGHTS */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Impact in action"
            title="Programs that restore dignity and hope"
            description="Every project reflects WFN’s commitment to health, education, mobility, and community care."
            centered
          />

          <div className="mt-10 overflow-hidden rounded-[32px] border border-slate-200 bg-brand-cream shadow-[0_20px_50px_rgba(15,23,42,0.05)]">
            <div className="relative h-[340px] md:h-[420px]">
              {homeHighlights.map((item, index) => (
                <div
                  key={item.title}
                  className="highlight-slide"
                  style={{ animationDelay: `${index * 3}s` }}
                >
                  <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-[340px] w-full object-cover md:h-[420px]"
                    />
                    <div className="flex flex-col justify-center bg-white p-8 md:p-12">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-crimson">{item.label}</p>
                      <h3 className="mt-3 font-display text-3xl text-brand-navy">{item.title}</h3>
                      <p className="mt-4 text-base leading-8 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURED PROGRAMS */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Impact in action"
            title="Practical support that changes lives"
            description="Each program brings direct, visible support to families, children, and communities who need it most."
            centered
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {programs.slice(0, 4).map((program, index) => (
              <Reveal key={program.slug} delay={index * 0.08}>
                <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(15,23,42,0.08)]">
                  <div className="overflow-hidden">
                    <img src={program.image} alt={program.title} className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-brand-crimson/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-crimson">
                        {program.category}
                      </span>
                      <Trophy size={16} className="text-brand-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{program.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{program.summary}</p>
                    <Link to={`/programs/${program.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-crimson transition hover:text-brand-crimson-dark">
                      Learn more <ArrowRight size={16} />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* OUR WORKS */}
      <section className="relative isolate overflow-hidden bg-brand-navy py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-crimson/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />

        <Container>
          <div className="relative">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Our works</p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">
                  Giving that reaches the people who need it
                </h2>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  From school supplies to safe drinking water, every donation turns into real, visible help for children and families.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {works.map((work, index) => {
                const Icon = workIcons[index]
                return (
                  <Reveal key={work.id} delay={index * 0.1}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white text-slate-900 shadow-[0_25px_60px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-2">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={work.image}
                          alt={work.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-crimson backdrop-blur">
                          {work.tag}
                        </span>
                        <div className="absolute bottom-0 right-5 translate-y-1/2">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-crimson text-white shadow-lg ring-4 ring-white">
                            <Icon size={26} />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-6 pt-9">
                        <h3 className="text-xl font-bold text-brand-navy">{work.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{work.description}</p>
                        <Link
                          to="/donate"
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-crimson transition-all hover:gap-3 hover:text-brand-crimson-dark"
                        >
                          Support this work <ArrowRight size={16} />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-[28px] border border-white/15 bg-white/5 p-8 text-center backdrop-blur lg:flex-row lg:p-10 lg:text-left">
                <div>
                  <p className="font-display text-2xl leading-snug sm:text-3xl">
                    “No one has ever become poor from giving.”
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Don’t ignore those who are seeking your support. Every small gift matters.
                  </p>
                </div>
                <Button
                  to="/donate"
                  variant="secondary"
                  size="lg"
                  className="!rounded-full bg-brand-gold text-slate-900 hover:bg-white"
                >
                  Donate Now <HeartHandshake size={18} />
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* WATER TREATMENT PLANT */}
      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <div className="overflow-hidden rounded-[28px] shadow-[0_28px_60px_rgba(15,23,42,0.12)]">
                <img
                  src="https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0000.jpg"
                  alt="Drinking water treatment plant and safe water installation"
                  className="h-[420px] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-crimson">Pure water</p>
                <h2 className="mt-3 font-display text-3xl text-brand-navy sm:text-4xl">
                  Clean, safe water starts with proper treatment.
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-600">
                  A drinking water treatment plant is a facility that takes raw water from a source like a river, well, or spring and cleans it so it is safe to drink.
                </p>

                <ol className="mt-6 space-y-3 text-sm leading-7 text-slate-700">
                  <li><span className="font-semibold text-brand-navy">1.</span> Screening and collection: large debris like leaves and sticks is filtered out.</li>
                  <li><span className="font-semibold text-brand-navy">2.</span> Coagulation and flocculation: chemicals are added so tiny dirt particles clump together.</li>
                  <li><span className="font-semibold text-brand-navy">3.</span> Sedimentation: heavier particles settle to the bottom, leaving clearer water on top.</li>
                  <li><span className="font-semibold text-brand-navy">4.</span> Filtration: water passes through sand, gravel, or charcoal to remove fine particles.</li>
                  <li><span className="font-semibold text-brand-navy">5.</span> Disinfection: chlorine, UV light, or ozone kills harmful germs.</li>
                </ol>

                <p className="mt-6 text-base leading-8 text-slate-600">
                  Without treatment, water can carry germs that cause diarrhea, typhoid, and cholera—especially in rural villages and schools. A small plant in a school or community provides a steady supply of safe drinking water for children and families.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why choose us"
            title="Rooted in trust, shaped by community"
            description="Our work is guided by values that keep us accountable to the people and places we serve."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.values.map((value, index) => {
              const Icon = valueIcons[index]
              return (
                <Reveal key={value.title} delay={index * 0.08}>
                  <Card className="h-full p-6">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-crimson/10 text-brand-crimson">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{value.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* GALLERY */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Gallery" title="Moments from the field" description="A glimpse into the communities, volunteers, and families we stand beside." />
            <Link to="/gallery" className="hidden items-center gap-2 text-sm font-semibold text-brand-crimson transition hover:text-brand-crimson-dark md:inline-flex">
              View gallery <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-max gap-5">
              {gallery.slice(0, 6).map((image, index) => (
                <Reveal key={image.id} delay={index * 0.05}>
                  <div className="group w-[280px] shrink-0 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_35px_rgba(15,23,42,0.08)] sm:w-[340px]">
                    <div className="overflow-hidden">
                      <img src={image.src} alt={image.alt} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-crimson">{image.category}</p>
                      <h3 className="mt-2 text-lg font-semibold text-slate-900">{image.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{image.alt}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* REGISTERED & TRANSPARENT (replaces testimonials) */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="grid gap-8 rounded-[28px] border border-slate-200 bg-brand-cream p-8 lg:grid-cols-2 lg:p-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">Registered &amp; trusted</p>
                <h2 className="mt-3 font-display text-3xl text-brand-navy sm:text-4xl">
                  A registered non-profit you can count on.
                </h2>
                <p className="mt-4 text-slate-600">
                  WFN is a non-governmental, non-profit, non-political and non-religious organization, registered and affiliated with the Social Welfare Council.
                </p>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {siteConfig.registration.map((item) => (
                  <li key={item.label} className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                    <span className="font-semibold">{item.label}</span>
                    <span className="text-right">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>



      {/* FINAL CTA */}
<section className="py-20 sm:py-24">
  <Container>
    <Reveal>
      <div className="rounded-[32px] bg-[linear-gradient(135deg,#0b2a5b,#163f8c)] px-6 py-10 text-white shadow-[0_30px_70px_rgba(11,42,91,0.22)] sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            Take action
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Stand with those who need support.
          </h2>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 lg:mt-0">
          <Button
            to="/donate"
            variant="secondary"
            size="lg"
            className="!rounded-full !border-blue-600 !bg-blue-600 !text-white shadow-lg shadow-blue-950/20 transition hover:!border-blue-700 hover:!bg-blue-700 hover:!text-white"
          >
            Donate
          </Button>

          <Button
            to="/contact"
            variant="outline"
            size="lg"
            className="!rounded-full !border-blue-600 !bg-blue-600 !text-white shadow-lg shadow-blue-950/20 transition hover:!border-blue-700 hover:!bg-blue-700 hover:!text-white"
          >
            Volunteer
          </Button>
        </div>
      </div>
    </Reveal>
  </Container>
</section>
    </>
  )
}