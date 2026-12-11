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

    const canonicalUrl = `https://workfornepal.org.np${window.location.pathname === '/' ? '/' : window.location.pathname}`

    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    canonical.href = canonicalUrl

    if (!canonical.parentNode) {
      document.head.appendChild(canonical)
    }

    const ogUrl = document.querySelector('meta[property="og:url"]') || document.createElement('meta')
    ogUrl.setAttribute('property', 'og:url')
    ogUrl.content = canonicalUrl

    if (!ogUrl.parentNode) {
      document.head.appendChild(ogUrl)
    }

    const twitterUrl = document.querySelector('meta[name="twitter:url"]') || document.createElement('meta')
    twitterUrl.setAttribute('name', 'twitter:url')
    twitterUrl.content = canonicalUrl

    if (!twitterUrl.parentNode) {
      document.head.appendChild(twitterUrl)
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]') || document.createElement('meta')
    twitterTitle.setAttribute('name', 'twitter:title')
    twitterTitle.content = appTitle

    if (!twitterTitle.parentNode) {
      document.head.appendChild(twitterTitle)
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]') || document.createElement('meta')
    twitterDescription.setAttribute('name', 'twitter:description')
    twitterDescription.content = metaDescription.content

    if (!twitterDescription.parentNode) {
      document.head.appendChild(twitterDescription)
    }
  }, [title, description])
}
