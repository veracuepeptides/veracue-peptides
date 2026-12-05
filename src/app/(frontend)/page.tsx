import { HomePreloaderWrapper } from '@/components/home/HomePreloaderWrapper'
import { Hero } from '@/components/home/Hero'
import { CategoriesSection } from '@/components/home/CategoriesSection'
import { TrustBadges } from '@/components/shared/TrustBadges'
import { VialSpecifications } from '@/components/home/VialSpecifications'
import { FaqSection } from '@/components/home/FaqSection'
import { BlogSection } from '@/components/home/BlogSection'
import { JourneySection } from '@/components/home/JourneySection'
import { WhatSetsUsApart } from '@/components/home/WhatSetsUsApart'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { FAQ_KEYS } from '@/lib/home/faqKeys'
import { DifferenceSection } from '@/components/home/DifferenceSection'
import { BestSellerSection } from '@/components/home/BestSellerSection'
import { MilitaryDiscountSection } from '@/components/home/MilitaryDiscountSection'
import { Metadata } from 'next'
import { getTranslations, getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import { pickMessages } from '@/lib/i18n/pickMessages'
import { getOgImageUrl } from '@/lib/utils'
import { safeJsonLd } from '@/lib/seo/jsonLd'
import { getOrganizationIdentityFields } from '@/lib/site/identity'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getFeaturedImageUrl, formatPostDate } from '@/lib/blog/postDisplay'
import { estimateReadingTime } from '@/lib/blog/readingTime'

export async function generateMetadata({
  params,
}: {
  params?: Promise<any>
}): Promise<Metadata> {
  const locale = 'en'
  const t = await getTranslations('home')
  // Brand-first title avoids duplicating the root template ("| Veracue Labs") while owning
  // exact branded searches ("Veracue Lab" / "Veracue Labs") on characters 1-12.
  const title = `Veracue Labs | ${t('metaTitle')}`
  const description = t('metaDescription')
  const path = true ? '/' : `/${locale}`

  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com'
  const homeOgImage = `${serverUrl}/veracue-images/veracue-home-og.png`

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,

    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: path,
      siteName: 'Veracue Labs',
      images: [
        {
          url: homeOgImage,
          width: 1200,
          height: 675,
          alt: 'Veracue Labs',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [homeOgImage],
    },
  }
}

import { getShopProducts } from '@/app/(frontend)/(shop)/actions'
import { getVisibleCategories } from '@/app/(frontend)/actions/categories'

// Cached for two days (172800s; Next.js needs a literal number here, not an expression).
// Saving content in the admin refreshes the affected pages straight away instead of waiting for this
// (see lib/revalidate.ts). Nothing here depends on the visitor.
export const revalidate = 172800

export default async function Homepage() {
  const t = await getTranslations('home')
  const title = t('metaTitle')
  const description = t('metaDescription')
  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com'
  // Single source of truth with the on-page FAQ list — pulling from the same FAQ_KEYS/t()
  // pair FaqSection itself uses means the structured data can never drift out of sync with
  // what's actually rendered on the page.
  const faqJsonLd = FAQ_KEYS.map((key) => ({
    '@type': 'Question',
    name: t(`faqSection.items.${key}.question`),
    acceptedAnswer: {
      '@type': 'Answer',
      text: t(`faqSection.items.${key}.answer`),
    },
  }))
  let products: any[] = []
  let categories: any[] = []
  let blogPosts: any[] = []
  try {
    categories = await getVisibleCategories()
  } catch (e) {
    console.error("Failed to fetch categories", e)
  }
  try {
    const payload = await getPayload({ config: configPromise })
    const { docs } = await payload.find({
      collection: 'blog-posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 4,
      depth: 1,
    })
    blogPosts = docs.map((post: any) => ({
      slug: post.slug,
      title: post.title,
      category: post.category || '',
      excerpt: post.excerpt || '',
      imageSrc: getFeaturedImageUrl(post),
      readTime: post.readTime || estimateReadingTime(post.content),
      date: formatPostDate(post.publishedAt || post.createdAt),
    }))
  } catch (e) {
    console.error("Failed to fetch blog posts", e)
  }
  try {
    const bestSellers = await getShopProducts({ limit: 8, sort: 'newest', bestSellersOnly: true })
    products = bestSellers.success && bestSellers.products ? (bestSellers.products as any[]) : []

    // Fill any remaining slots with other live products so the section is never sparse
    // before best sellers have been curated in the admin.
    if (products.length < 8) {
      const fallback = await getShopProducts({ limit: 8, sort: 'newest' })
      if (fallback.success && fallback.products) {
        const existingIds = new Set(products.map((p: any) => p.id))
        const filler = (fallback.products as any[]).filter(p => !existingIds.has(p.id))
        products = [...products, ...filler].slice(0, 8)
      }
    }
  } catch (e) {
    console.error("Failed to fetch featured products", e)
  }

  const pageMessages = pickMessages(await getMessages(), [
    'home.bestSeller',
    'home.blogSection',
    'home.faqSection',
    'home.militaryDiscount',
    'home.whyChooseUs',
    'home.trustBadges',
  ])

  return (
    <>
      <NextIntlClientProvider messages={pageMessages}>
        <div className="flex flex-col w-full min-h-screen relative z-10 bg-black overflow-x-clip">
          <Hero />
          <BestSellerSection products={products} />
          <DifferenceSection />
          <WhatSetsUsApart />
          <VialSpecifications />
          <CategoriesSection categories={categories} />
          <TrustBadges />
          <MilitaryDiscountSection />
          <JourneySection />
          <WhyChooseUs />
          <BlogSection posts={blogPosts} />
          <FaqSection />
        </div>
      </NextIntlClientProvider>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${serverUrl}/#organization`,
                name: 'Veracue Labs',
                alternateName: ['Veracue', 'Veracue Lab', 'Veracue Labs LLC'],
                legalName: 'Veracue Labs LLC',
                url: serverUrl,
                foundingDate: '2026-10',
                description: 'Supplier of research-use-only synthetic peptides for laboratory research.',
                knowsAbout: [
                  'Synthetic research peptides',
                  'Reverse-phase HPLC purity testing',
                  'Mass spectrometry identity verification',
                ],
                email: 'orders@veracuelabs.com',
                logo: {
                  '@type': 'ImageObject',
                  '@id': `${serverUrl}/#logo`,
                  url: `${serverUrl}/veracue-images/logo-header.png`,
                },
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'customer support',
                  email: 'orders@veracuelabs.com',
                  availableLanguage: ['English'],
                },
                ...getOrganizationIdentityFields(),
              },
              {
                '@type': 'WebSite',
                '@id': `${serverUrl}/#website`,
                url: serverUrl,
                name: 'Veracue Labs',
                // Spellings people actually type; Google reads WebSite name and alternateName for the site name shown in results.
                alternateName: ['Veracue Lab', 'Veracue', 'VeracueLabs'],
                inLanguage: 'en',
                publisher: { '@id': `${serverUrl}/#organization` },
              },
              {
                '@type': 'WebPage',
                '@id': `${serverUrl}/#webpage`,
                url: `${serverUrl}/`,
                name: title,
                description,
                inLanguage: 'en',
                isPartOf: { '@id': `${serverUrl}/#website` },
                about: { '@id': `${serverUrl}/#organization` },
              },
              {
                '@type': 'FAQPage',
                '@id': `${serverUrl}/#faq`,
                mainEntity: faqJsonLd,
              },
            ],
          }),
        }}
      />
    </>
  )
}
