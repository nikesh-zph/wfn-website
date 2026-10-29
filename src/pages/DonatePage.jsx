
import { useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Heart,
  HeartHandshake,
  Landmark,
  LockKeyhole,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
} from 'lucide-react'

import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import { siteConfig } from '../data/siteConfig'
import usePageMetadata from '../hooks/usePageMetadata'

const donationAmounts = [500, 1000, 2500, 5000, 10000, 25000]

const donationPrograms = [
  {
    value: 'where-needed',
    label: 'Where it is needed most',
    description: 'Support our most urgent community needs.',
    icon: HeartHandshake,
  },
  {
    value: 'education',
    label: 'Education for all',
    description: 'Help children access learning opportunities.',
    icon: Building2,
  },
  {
    value: 'healthcare',
    label: 'Health and wellbeing',
    description: 'Support health awareness and outreach.',
    icon: ShieldCheck,
  },
  {
    value: 'livelihood',
    label: 'Sustainable livelihoods',
    description: 'Help communities build sustainable futures.',
    icon: Sparkles,
  },
]

const impactAreas = [
  'Education and learning resources for children',
  'Emergency assistance for families in need',
  'Health awareness and community outreach',
  'Skills development and livelihood opportunities',
]

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  country: 'Nepal',
  amount: '1000',
  customAmount: '',
  frequency: 'one-time',
  program: 'where-needed',
  message: '',
  anonymous: false,
}

export default function DonatePage() {
  usePageMetadata({
    title: 'Donate to Work for Nepal',
    description:
      'Support Work for Nepal and help strengthen education, healthcare, livelihoods, and community development across Nepal.',
  })

  const donation = siteConfig.donation || {}

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const selectedAmount =
    form.amount === 'custom'
      ? Number(form.customAmount)
      : Number(form.amount)

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: '',
    }))

    setSubmitted(false)
  }

  const validateForm = () => {
    const nextErrors = {}

    if (!form.anonymous && !form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (!form.anonymous && !form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (
      !form.anonymous &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (
      !Number.isFinite(selectedAmount) ||
      selectedAmount < 1
    ) {
      nextErrors.amount = 'Please enter a valid donation amount.'
    }

    if (
      form.amount === 'custom' &&
      !form.customAmount.trim()
    ) {
      nextErrors.amount = 'Please enter your preferred amount.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    setSubmitted(true)
  }

  const formatAmount = (amount) =>
    new Intl.NumberFormat('en-NP', {
      maximumFractionDigits: 2,
    }).format(amount)

  return (
    <>
      <PageHeader
        eyebrow="Make a Difference"
        title="Your kindness can change a life."
        description="Every contribution helps communities access opportunities, essential resources, and a brighter future. Join Work for Nepal in creating meaningful change."
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Donate' },
        ]}
      />

      {/* Donation introduction */}
      <section className="bg-brand-cream py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            {/* Left information panel */}
            <div className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[30px] bg-brand-navy p-7 text-white shadow-xl sm:p-9">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-gold">
                  <Heart size={30} />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">
                  Your generosity matters
                </p>

                <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Together, we can make a difference.
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-200 sm:text-base">
                  Your support helps Work for Nepal strengthen
                  communities through education, health awareness,
                  emergency assistance, and sustainable livelihoods.
                </p>

                <div className="mt-8 space-y-5">
                  {impactAreas.map((area) => (
                    <div key={area} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold">
                        <CheckCircle2 size={16} />
                      </span>

                      <p className="text-sm leading-6 text-slate-200">
                        {area}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-9 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center gap-3">
                    <ShieldCheck
                      size={23}
                      className="shrink-0 text-brand-gold"
                    />

                    <div>
                      <h3 className="font-semibold">
                        Give with confidence
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-300">
                        Choose how you want to contribute and contact
                        our team if you need assistance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bank transfer information */}
              <div className="mt-6 rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-crimson/10 text-brand-crimson">
                    <Landmark size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-brand-navy">
                      Bank transfer
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Prefer to donate directly?
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Bank name
                    </dt>

                    <dd className="mt-1 font-semibold text-slate-800">
                      {donation.bankName || 'Nabil Bank, Damak Branch'}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Account name
                    </dt>

                    <dd className="mt-1 font-semibold text-slate-800">
                      {donation.accountName || 'Work For Nepal'}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Account number
                    </dt>

                    <dd className="mt-1 break-all font-semibold text-slate-800">
                      {donation.accountNumber || '02201017501631'}
                    </dd>
                  </div>

                  {donation.swift && (
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        SWIFT code
                      </dt>

                      <dd className="mt-1 font-semibold text-slate-800">
                        {donation.swift}
                      </dd>
                    </div>
                  )}
                </dl>

                <p className="mt-5 rounded-xl bg-brand-cream p-4 text-sm leading-6 text-slate-600">
                  Please contact our team if you need help with a
                  bank transfer or want to discuss a program
                  sponsorship.
                </p>

                <div className="mt-5">
                  <Button
                    to="/contact"
                    variant="outline"
                    size="md"
                    className="w-full justify-center !rounded-full"
                  >
                    Contact our team
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Donation form */}
            <div
              id="donation-form"
              className="rounded-[30px] border border-slate-200/80 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-crimson">
                    Make your contribution
                  </p>

                  <h2 className="mt-3 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
                    Make a donation
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    Choose an amount, select a cause, and tell us a
                    little about yourself.
                  </p>
                </div>

                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-crimson/10 text-brand-crimson sm:flex">
                  <HeartHandshake size={28} />
                </div>
              </div>

              {submitted ? (
                <div
                  className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 size={30} />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-emerald-950">
                    Your donation details are ready!
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-emerald-900">
                    You selected a{' '}
                    {form.frequency === 'monthly'
                      ? 'monthly'
                      : 'one-time'}{' '}
                    contribution of{' '}
                    <strong>
                      NPR {formatAmount(selectedAmount)}
                    </strong>
                    .
                  </p>

                  <p className="mt-3 text-sm leading-7 text-emerald-900">
                    Please use the bank details on this page to make
                    your transfer, then contact Work for Nepal to
                    coordinate your contribution. No payment has
                    been processed, and your details have not been
                    sent to a server.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button
                      to="/contact"
                      variant="primary"
                      size="lg"
                      className="justify-center !rounded-full"
                    >
                      Contact Work for Nepal
                      <ArrowRight size={17} />
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm)
                        setErrors({})
                        setSubmitted(false)
                      }}
                      className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                    >
                      Make another donation
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-8"
                >
                  {/* Frequency */}
                  <fieldset>
                    <legend className="text-sm font-bold text-slate-800">
                      1. How would you like to give?
                    </legend>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {[
                        {
                          value: 'one-time',
                          label: 'One-time gift',
                          description: 'Give once',
                        },
                        {
                          value: 'monthly',
                          label: 'Monthly giving',
                          description: 'Support regularly',
                        },
                      ].map((option) => {
                        const active =
                          form.frequency === option.value

                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              updateField('frequency', option.value)
                            }
                            aria-pressed={active}
                            className={`rounded-2xl border p-4 text-left transition duration-200 ${
                              active
                                ? 'border-brand-crimson bg-brand-crimson/[0.05] ring-1 ring-brand-crimson'
                                : 'border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-slate-800">
                                {option.label}
                              </span>

                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                  active
                                    ? 'border-brand-crimson bg-brand-crimson text-white'
                                    : 'border-slate-300'
                                }`}
                              >
                                {active && (
                                  <span className="h-2 w-2 rounded-full bg-white" />
                                )}
                              </span>
                            </span>

                            <span className="mt-2 block text-xs text-slate-500">
                              {option.description}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* Donation amount */}
                  <fieldset>
                    <legend className="text-sm font-bold text-slate-800">
                      2. Choose your donation amount
                    </legend>

                    <p className="mt-1 text-sm text-slate-500">
                      Select an amount in Nepalese rupees (NPR).
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {donationAmounts.map((amount) => {
                        const active =
                          form.amount === String(amount)

                        return (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => {
                              updateField('amount', String(amount))
                              updateField('customAmount', '')
                            }}
                            aria-pressed={active}
                            className={`rounded-xl border px-3 py-4 text-center transition ${
                              active
                                ? 'border-brand-crimson bg-brand-crimson text-white shadow-md shadow-brand-crimson/15'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-brand-crimson hover:text-brand-crimson'
                            }`}
                          >
                            <span className="block text-xs font-medium opacity-80">
                              NPR
                            </span>

                            <span className="mt-1 block text-lg font-bold">
                              {formatAmount(amount)}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => updateField('amount', 'custom')}
                      aria-pressed={form.amount === 'custom'}
                      className={`mt-3 w-full rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                        form.amount === 'custom'
                          ? 'border-brand-crimson bg-brand-crimson/5 text-brand-crimson'
                          : 'border-slate-200 text-slate-600 hover:border-brand-crimson'
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <CircleDollarSign size={18} />
                        Enter a custom amount
                      </span>
                    </button>

                    {form.amount === 'custom' && (
                      <div className="mt-4">
                        <label
                          htmlFor="customAmount"
                          className="mb-2 block text-sm font-medium text-slate-700"
                        >
                          Custom amount (NPR)
                        </label>

                        <input
                          id="customAmount"
                          type="number"
                          min="1"
                          step="any"
                          inputMode="decimal"
                          value={form.customAmount}
                          onChange={(event) =>
                            updateField(
                              'customAmount',
                              event.target.value,
                            )
                          }
                          placeholder="Enter your amount"
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/10"
                        />
                      </div>
                    )}

                    {errors.amount && (
                      <p className="mt-2 text-sm text-red-600">
                        {errors.amount}
                      </p>
                    )}
                  </fieldset>

                  {/* Program selection */}
                  <fieldset>
                    <legend className="text-sm font-bold text-slate-800">
                      3. Where would you like to help?
                    </legend>

                    <div className="mt-4 space-y-3">
                      {donationPrograms.map((program) => {
                        const Icon = program.icon
                        const active = form.program === program.value

                        return (
                          <button
                            key={program.value}
                            type="button"
                            onClick={() =>
                              updateField('program', program.value)
                            }
                            aria-pressed={active}
                            className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                              active
                                ? 'border-brand-crimson bg-brand-crimson/[0.04] ring-1 ring-brand-crimson'
                                : 'border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            <span
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                active
                                  ? 'bg-brand-crimson text-white'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <Icon size={21} />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-bold text-slate-800">
                                {program.label}
                              </span>

                              <span className="mt-1 block text-xs leading-5 text-slate-500">
                                {program.description}
                              </span>
                            </span>

                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                active
                                  ? 'border-brand-crimson bg-brand-crimson text-white'
                                  : 'border-slate-300'
                              }`}
                            >
                              {active && (
                                <span className="h-2 w-2 rounded-full bg-white" />
                              )}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* Donor details */}
                  <div>
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-slate-800">
                        4. Your information
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Share your details so our team can coordinate
                        your contribution.
                      </p>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-4">
                      <input
                        type="checkbox"
                        checked={form.anonymous}
                        onChange={(event) =>
                          updateField('anonymous', event.target.checked)
                        }
                        className="mt-1 h-4 w-4 accent-brand-crimson"
                      />

                      <span>
                        <span className="block text-sm font-semibold text-slate-800">
                          I prefer to donate anonymously
                        </span>

                        <span className="mt-1 block text-xs leading-5 text-slate-500">
                          Your name and email will not be required
                          by this form.
                        </span>
                      </span>
                    </label>

                    {!form.anonymous && (
                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="fullName"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Full name
                            <span className="text-brand-crimson"> *</span>
                          </label>

                          <div className="relative">
                            <User
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                              id="fullName"
                              type="text"
                              autoComplete="name"
                              value={form.fullName}
                              onChange={(event) =>
                                updateField('fullName', event.target.value)
                              }
                              placeholder="Enter your full name"
                              aria-invalid={Boolean(errors.fullName)}
                              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/10"
                            />
                          </div>

                          {errors.fullName && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Email address
                            <span className="text-brand-crimson"> *</span>
                          </label>

                          <div className="relative">
                            <Mail
                              size={18}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                              id="email"
                              type="email"
                              autoComplete="email"
                              value={form.email}
                              onChange={(event) =>
                                updateField('email', event.target.value)
                              }
                              placeholder="you@example.com"
                              aria-invalid={Boolean(errors.email)}
                              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/10"
                            />
                          </div>

                          {errors.email && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Phone number
                            <span className="ml-1 text-xs text-slate-400">
                              (Optional)
                            </span>
                          </label>

                          <input
                            id="phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={(event) =>
                              updateField('phone', event.target.value)
                            }
                            placeholder="+977 ..."
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/10"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="country"
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            Country
                          </label>

                          <input
                            id="country"
                            type="text"
                            autoComplete="country-name"
                            value={form.country}
                            onChange={(event) =>
                              updateField('country', event.target.value)
                            }
                            placeholder="Your country"
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/10"
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-5">
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-slate-700"
                      >
                        Message
                        <span className="ml-1 text-xs text-slate-400">
                          (Optional)
                        </span>
                      </label>

                      <textarea
                        id="message"
                        rows={3}
                        value={form.message}
                        onChange={(event) =>
                          updateField('message', event.target.value)
                        }
                        placeholder="Share a message or tell us about your preferred way to contribute..."
                        className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/10"
                      />
                    </div>
                  </div>

                  {/* Donation summary */}
                  <div className="rounded-2xl border border-brand-crimson/15 bg-brand-cream p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Your contribution
                        </p>

                        <p className="mt-2 text-sm text-slate-600">
                          {form.frequency === 'monthly'
                            ? 'Monthly donation'
                            : 'One-time donation'}
                        </p>
                      </div>

                      <Wallet
                        size={24}
                        className="text-brand-crimson"
                      />
                    </div>

                    <p className="mt-3 break-words text-3xl font-black text-brand-navy sm:text-4xl">
                      NPR {formatAmount(
                        Number.isFinite(selectedAmount) &&
                          selectedAmount > 0
                          ? selectedAmount
                          : 0,
                      )}
                    </p>

                    <p className="mt-3 text-xs leading-5 text-slate-500">
                      {form.frequency === 'monthly'
                        ? 'Selected monthly amount. Recurring payments are not activated by this form.'
                        : 'Selected one-time contribution. Payment will need to be completed separately.'}
                    </p>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-brand-crimson px-6 py-4 text-base font-bold text-white shadow-lg shadow-brand-crimson/20 transition hover:-translate-y-0.5 hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-brand-crimson/20"
                  >
                    <Heart size={20} />
                    Continue with donation
                    <ArrowRight size={19} />
                  </button>

                  <div className="flex items-start justify-center gap-2 text-center text-xs leading-5 text-slate-500">
                    <LockKeyhole
                      size={15}
                      className="mt-0.5 shrink-0"
                    />

                    <p>
                      This form prepares your donation details.
                      It does not process payments or send personal
                      information to a server.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* How donations help */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Your impact"
            title="Every contribution can help create change."
            description="Your generosity can help communities access essential resources and opportunities for a more sustainable future."
            centered
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Building2,
                title: 'Education',
                description:
                  'Help improve access to learning resources and educational opportunities for children.',
              },
              {
                icon: HeartHandshake,
                title: 'Community care',
                description:
                  'Support families and underserved communities facing urgent challenges.',
              },
              {
                icon: Sparkles,
                title: 'Sustainable futures',
                description:
                  'Contribute to health awareness, skills development, and livelihood initiatives.',
              },
            ].map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-[26px] border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-crimson/10 text-brand-crimson">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-brand-navy">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing call to action */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <Container>
          <div className="overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,#0b2a5b,#dc143c)] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-brand-gold">
              <Heart size={32} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">
              Be part of the change
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              A stronger Nepal starts with people who care.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
              Whether you donate, volunteer, or partner with us,
              your support can help create meaningful opportunities
              for communities across Nepal.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#donation-form"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-7 py-3.5 font-bold text-slate-900 transition hover:bg-white"
              >
                Donate today
                <ArrowRight size={18} />
              </a>

              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="!rounded-full border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <MessageCircle size={17} />
                Get in touch
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
