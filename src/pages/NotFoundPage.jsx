import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import usePageMetadata from '../hooks/usePageMetadata'

export default function NotFoundPage() {
  usePageMetadata({
    title: 'Page not found',
    description: 'The page you are looking for does not exist on the Work for Nepal website.',
  })

  return (
    <section className="bg-brand-cream py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-[0_18px_30px_rgba(15,23,42,0.06)] sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-crimson">404 error</p>
          <h1 className="mt-5 font-display text-5xl text-slate-900">Page not found</h1>
          <p className="mt-5 text-base leading-8 text-slate-600">
            The page you’re looking for has moved, been removed, or never existed.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/" variant="primary" size="lg" className="!rounded-full">
              Back to home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
