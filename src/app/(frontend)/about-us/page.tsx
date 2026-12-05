import React from 'react'
import type { Metadata } from 'next'
import { getTranslations, getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import { pickMessages } from '@/lib/i18n/pickMessages'
import { AboutHero } from '@/components/about/AboutHero'
import { MissionPhilosophyJourney } from '@/components/about/MissionPhilosophyJourney'
import { WhyChooseUsGrid } from '@/components/about/WhyChooseUsGrid'
import { ResearchProcessTimeline } from '@/components/about/ResearchProcessTimeline'
import { OurServices } from '@/components/about/OurServices'
import { ComplianceStatement } from '@/components/about/ComplianceStatement'
import { SharedFaqSection } from '@/components/shared/SharedFaqSection'
import { getOgImageUrl } from '@/lib/utils'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

const ABOUT_FAQ_KEYS = [
  'trustworthySupplier',
  'analyticalQuality',
  'laboratoryResearchOnly',
  'documentationProvided',
  'coaVerification',
  'institutionalOrders',
  'bulkOrders',
  'domesticVsOverseas',
  'batchQuestions',
  'supplierAccountability',
]

const slug = 'about-us'

// Cached for two days (172800s; Next.js needs a literal number here, not an expression).
// Nothing here depends on the visitor or the CMS, so this page only changes with a deploy.
export const revalidate = 172800

export async function generateMetadata({
  params,
}: {
  params?: Promise<any>
}): Promise<Metadata> {
  const locale = 'en'
  const t = await getTranslations('content.aboutPage')
  const title = t('metaTitle')
  const description = t('metaDescription')
  const path = true ? `/${slug}` : `/${locale}/${slug}`

  return {
    // The title already carries the brand first, so skip the root "| Veracue Labs" suffix.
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
          url: getOgImageUrl(title, description, undefined, 'ABOUT VERACUE LABS', 'veracue-glow-50mg-underwater-seabed.webp'),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [getOgImageUrl(title, description, undefined, 'ABOUT VERACUE LABS', 'veracue-glow-50mg-underwater-seabed.webp')],
    },
  }
}

export default async function AboutPage({
  params,
}: {
  params?: Promise<any>
}) {
  const locale = 'en'
  const t = await getTranslations('content.aboutPage')
  const title = t('metaTitle')
  const description = t('metaDescription')

  const aboutFaqs = ABOUT_FAQ_KEYS.map((key) => ({
    question: t(`faqs.${key}.question`),
    answer: t(`faqs.${key}.answer`),
  }))

  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com'
  const path = true ? `/${slug}` : `/${locale}/${slug}`
  const url = `${baseUrl}${path}`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCompactOrganizationNode(baseUrl),
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#organization` },
        mainEntity: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: false ? 'Inicio' : 'Home', item: true ? baseUrl : `${baseUrl}/${locale}` },
          { '@type': 'ListItem', position: 2, name: false ? 'Sobre Nosotros' : 'About Us' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: aboutFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }

  const pageMessages = pickMessages(await getMessages(), [
    'content.aboutHero',
    'content.complianceStatement',
    'content.missionPhilosophyJourney',
    'content.ourServices',
    'content.whyChooseUsGrid',
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
    <NextIntlClientProvider messages={pageMessages}>
    <div className="bg-[#f0efeb] min-h-screen">
      <AboutHero />
      <MissionPhilosophyJourney />
      <WhyChooseUsGrid />
      <ResearchProcessTimeline />
      <OurServices />
      <ComplianceStatement />

      {/* FAQ Section with dark theme context if desired, or default cream.
          SharedFaqSection sets its own bg-cream container, so we'll wrap it and override if needed,
          but its native styling works perfectly here. */}
      <SharedFaqSection
        title={t('faqTitle')}
        description={t('faqDescription')}
        faqs={aboutFaqs}
      />
    </div>
    </NextIntlClientProvider>
    </>
  )
}
