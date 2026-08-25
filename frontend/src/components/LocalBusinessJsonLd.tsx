import { useEffect } from 'react'
import { COMPANY } from '../lib/constants'

export function LocalBusinessJsonLd() {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: COMPANY.name,
      email: COMPANY.email,
      sameAs: [COMPANY.instagramUrl],
      areaServed: `${COMPANY.city}, ${COMPANY.state}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: COMPANY.city,
        addressRegion: COMPANY.state,
        addressCountry: 'BR',
      },
    })
    document.head.appendChild(script)
    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return null
}
