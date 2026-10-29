import { useState } from 'react'
import {  Mail } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { leadership, members, staff } from '../../data/team'

const initials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

function Photo({ person }) {
  const [failed, setFailed] = useState(false)

  if (!person.image || failed) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-navy to-brand-crimson font-display text-5xl font-bold text-white"
        aria-label={person.name}
      >
        {initials(person.name)}
      </div>
    )
  }

  return (
    <img
      src={person.image}
      alt={`${person.name}, ${person.role} of Work For Nepal`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  )
}

function SocialIcons({ person, tone = 'light' }) {
  if (!person.email && !person.facebook) return null
  const base =
    tone === 'light'
      ? 'bg-white/15 text-white hover:bg-white hover:text-brand-crimson'
      : 'bg-slate-100 text-slate-600 hover:bg-brand-crimson hover:text-white'

  return (
    <div className="flex gap-2">
      {/* {person.facebook && (
        <a
          href={person.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${person.name} on Facebook`}
          className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${base}`}
        >
          <Facebook size={16} />
        </a>
      )} */}
      {person.email && (
        <a
          href={`mailto:${person.email}`}
          aria-label={`Email ${person.name}`}
          className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${base}`}
        >
          <Mail size={16} />
        </a>
      )}
    </div>
  )
}

function GroupTitle({ children, subtitle }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <div>
        <h3 className="font-display text-2xl text-brand-navy sm:text-3xl">{children}</h3>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      <span className="hidden h-px flex-1 bg-gradient-to-r from-brand-crimson/40 to-transparent sm:block" />
    </div>
  )
}

function LeaderCard({ person, index }) {
  return (
    <Reveal delay={index * 0.08}>
      <article className="group relative aspect-[3/4] overflow-hidden rounded-[28px] bg-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.15)]">
        <div className="h-full w-full transition duration-700 group-hover:scale-105">
          <Photo person={person} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/20 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-brand-crimson px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-lg">
          {person.role}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <h4 className="font-display text-xl leading-tight sm:text-2xl">{person.name}</h4>
          <div className="mt-3 h-0.5 w-10 rounded bg-brand-gold transition-all duration-300 group-hover:w-20" />
          <div className="mt-4 translate-y-0 opacity-100 transition duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            <SocialIcons person={person} tone="light" />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function MemberCard({ person, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(15,23,42,0.1)]">
        <div className="aspect-square overflow-hidden bg-slate-100">
          <div className="h-full w-full transition duration-700 group-hover:scale-110">
            <Photo person={person} />
          </div>
        </div>
        <div className="p-4">
          <h4 className="text-base font-bold leading-snug text-brand-navy">{person.name}</h4>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-crimson">
            {person.role}
          </p>
          {(person.email || person.facebook) && (
            <div className="mt-3 flex justify-center">
              <SocialIcons person={person} tone="dark" />
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default function TeamSection() {
  return (
    <section id="team" className="relative overflow-hidden bg-brand-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-brand-crimson/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-brand-navy/10 blur-3xl" />

      <Container>
        <div className="relative">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-crimson">Our people</p>
              <h2 className="mt-3 font-display text-3xl text-brand-navy sm:text-4xl lg:text-5xl">
                The people behind Work For Nepal
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We enrich lives through services. Meet the board and team who guide WFN’s work for needy and vulnerable people.
              </p>
            </div>
          </Reveal>

          <div className="mt-16">
            <GroupTitle subtitle="Office bearers of the executive board">Board leadership</GroupTitle>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {leadership.map((person, index) => (
                <LeaderCard key={person.id} person={person} index={index} />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <GroupTitle subtitle="Dedicated members of the board">Board members</GroupTitle>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
              {members.map((person, index) => (
                <MemberCard key={person.id} person={person} index={index} />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <GroupTitle subtitle="Working in the field every day">Office staff</GroupTitle>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
              {staff.map((person, index) => (
                <MemberCard key={person.id} person={person} index={index} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}