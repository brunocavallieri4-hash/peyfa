import { About } from '@/components/about'
import { Branches } from '@/components/branches'
import { Catalog } from '@/components/catalog'
import { Deliveries } from '@/components/deliveries'
import { Hero } from '@/components/hero'
import { QuoteProvider } from '@/components/quote-context'
import { QuoteForm } from '@/components/quote-form'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { BRANCHES, BRANDS, SITE } from '@/lib/site'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': BRANCHES.map((b) => ({
    '@type': 'AutomotiveBusiness',
    name: `${SITE.name} - ${b.name}`,
    url: SITE.url,
    telephone: `+${SITE.whatsapp}`,
    email: SITE.email,
    image: `${SITE.url}/images/hero.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: b.name,
      addressRegion: 'Córdoba',
      addressCountry: 'AR',
    },
    openingHours: 'Mo-Sa 09:00-18:00',
    areaServed: 'AR',
    brand: BRANDS.map((name) => ({ '@type': 'Brand', name })),
    sameAs: [SITE.instagram],
  })),
}

export default function Page() {
  return (
    <QuoteProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Catalog />
        <Deliveries />
        <QuoteForm />
        <Branches />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </QuoteProvider>
  )
}
