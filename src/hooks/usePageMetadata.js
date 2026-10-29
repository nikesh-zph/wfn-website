import { useEffect } from 'react'

export default function usePageMetadata({ title, description }) {
  useEffect(() => {
    const appTitle = title ? `${title} | Work for Nepal` : 'Work for Nepal'
    document.title = appTitle

    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta')
    metaDescription.name = 'description'
    metaDescription.content = description || 'Work for Nepal builds opportunities, skills, and community-led resilience across Nepal.'

    if (!metaDescription.parentNode) {
      document.head.appendChild(metaDescription)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta')
    ogTitle.setAttribute('property', 'og:title')
    ogTitle.content = appTitle

    if (!ogTitle.parentNode) {
      document.head.appendChild(ogTitle)
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta')
    ogDescription.setAttribute('property', 'og:description')
    ogDescription.content = metaDescription.content

    if (!ogDescription.parentNode) {
      document.head.appendChild(ogDescription)
    }
  }, [title, description])
}
