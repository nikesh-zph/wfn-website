import { useState } from 'react'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Toast from '../components/ui/Toast'
import { siteConfig } from '../data/siteConfig'
import usePageMetadata from '../hooks/usePageMetadata'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

const validate = (values) => {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please provide a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (!values.message.trim()) errors.message = 'Please write a message.'

  return errors
}

export default function ContactPage() {
  usePageMetadata({
    title: 'Contact',
    description: 'Get in touch with Work for Nepal to volunteer, partner, or support our programs across Nepal.',
  })

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setIsLoading(true)

    await new Promise((resolve) => {
      setTimeout(resolve, 900)
    })

    setIsLoading(false)
    setForm(initialForm)
    setToastOpen(true)

    // TODO: connect this form handler to a backend or service like Formspree or EmailJS.
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s build a better future together."
        description="Whether you want to volunteer, support a program, or explore partnership opportunities, we’d love to hear from you."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-brand-cream py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_30px_rgba(15,23,42,0.06)] sm:p-8">
              <SectionHeading eyebrow="Send a message" title="Get in touch" description="Share your idea, question, or interest and our team will respond as soon as possible." />

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">Name</label>
                    <input id="name" name="name" value={form.name} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white focus:outline-none" placeholder="Your name" />
                    {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name}</p> : null}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                    <input id="email" type="email" name="email" value={form.email} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white focus:outline-none" placeholder="you@example.com" />
                    {errors.email ? <p className="mt-2 text-sm text-red-600">{errors.email}</p> : null}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-700">Phone</label>
                    <input id="phone" type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white focus:outline-none" placeholder="+977 98..." />
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-700">Subject</label>
                    <input id="subject" name="subject" value={form.subject} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white focus:outline-none" placeholder="Volunteer opportunity" />
                    {errors.subject ? <p className="mt-2 text-sm text-red-600">{errors.subject}</p> : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
                  <textarea id="message" name="message" rows="6" value={form.message} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white focus:outline-none" placeholder="Tell us how you'd like to contribute" />
                  {errors.message ? <p className="mt-2 text-sm text-red-600">{errors.message}</p> : null}
                </div>

                <Button type="submit" variant="primary" size="lg" className="!rounded-full" disabled={isLoading}>
                  {isLoading ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            </div>

            <aside className="rounded-[28px] bg-brand-navy p-6 text-white shadow-[0_20px_40px_rgba(11,42,91,0.18)] sm:p-8">
              <h3 className="text-2xl font-bold">Visit our office</h3>
              <ul className="mt-8 space-y-5 text-slate-200">
                <li className="flex gap-3"><MapPin className="mt-1 text-brand-gold" size={18} /> <span>{siteConfig.address}</span></li>
                <li className="space-y-2">
                  <div className="flex gap-3">
                    <Phone className="mt-1 text-brand-gold" size={18} />
                    <div className="space-y-1">
                      {siteConfig.phones?.map((number) => (
                        <a key={number} href={`tel:${number.replace(/\s+/g, '')}`} className="block transition hover:text-brand-gold">
                          {number}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex gap-3"><Mail className="mt-1 text-brand-gold" size={18} /> <a href={`mailto:${siteConfig.email}`} className="transition hover:text-brand-gold">{siteConfig.email}</a></li>
                <li className="flex gap-3"><Clock3 className="mt-1 text-brand-gold" size={18} /> <span>{siteConfig.officeHours}</span></li>
              </ul>

              <div className="mt-8 flex gap-3">
                {siteConfig.socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-brand-gold hover:text-brand-gold">
                    {social.label.slice(0, 1)}
                  </a>
                ))}
              </div>
            </aside>
          </div>

          <div className="mt-12 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_30px_rgba(15,23,42,0.06)]">
            <iframe
              title="WFN office map"
              src="https://www.google.com/maps?q=Kathmandu%20Nepal&z=12&output=embed"
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-20">
            <SectionHeading eyebrow="FAQ" title="Questions we hear most often" description="Helpful answers for volunteers, supporters, and partners who want to know more about our work." centered />
            <div className="mx-auto mt-10 max-w-3xl">
              <Accordion items={siteConfig.faqs} allowMultiple />
            </div>
          </div>
        </Container>
      </section>

      <Toast open={toastOpen} message="Thanks for reaching out. Our team will respond soon." onClose={() => setToastOpen(false)} />
    </>
  )
}
